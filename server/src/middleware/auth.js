import { clerkClient, getAuth, verifyToken } from "@clerk/express";
import User from "../models/User.js";
import {
  getClerkConfigError,
  getClerkJwtKey,
  getClerkSecretKey,
  isClerkServerConfigured,
} from "../utils/clerkConfig.js";

function normalizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function pickFirstString(candidates) {
  for (const candidate of candidates) {
    const normalizedCandidate = normalizeString(candidate);

    if (normalizedCandidate) {
      return normalizedCandidate;
    }
  }

  return "";
}

function getEmailFromAddressEntry(entry) {
  if (typeof entry === "string") {
    return normalizeString(entry);
  }

  if (!entry || typeof entry !== "object") {
    return "";
  }

  return pickFirstString([
    entry.emailAddress,
    entry.email_address,
    entry.address,
  ]);
}

function getPhoneFromEntry(entry) {
  if (typeof entry === "string") {
    return normalizeString(entry);
  }

  if (!entry || typeof entry !== "object") {
    return "";
  }

  return pickFirstString([entry.phoneNumber, entry.phone_number, entry.number]);
}

function getPrimaryEmail(clerkUser) {
  const primaryEmail = clerkUser.emailAddresses.find(
    (emailAddress) => emailAddress.id === clerkUser.primaryEmailAddressId,
  );

  return (
    primaryEmail?.emailAddress ||
    clerkUser.emailAddresses[0]?.emailAddress ||
    ""
  );
}

function getPrimaryPhone(clerkUser) {
  const primaryPhone = clerkUser.phoneNumbers.find(
    (phoneNumber) => phoneNumber.id === clerkUser.primaryPhoneNumberId,
  );

  return (
    primaryPhone?.phoneNumber || clerkUser.phoneNumbers[0]?.phoneNumber || ""
  );
}

function getDisplayName(clerkUser, fallbackEmail) {
  return (
    clerkUser.fullName?.trim() ||
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") ||
    fallbackEmail?.split("@")[0] ||
    "SwasthAI User"
  );
}

function getPrimaryEmailFromClaims(sessionClaims) {
  return pickFirstString([
    sessionClaims?.email,
    sessionClaims?.email_address,
    getEmailFromAddressEntry(sessionClaims?.primary_email_address),
    getEmailFromAddressEntry(sessionClaims?.email_addresses?.[0]),
    getEmailFromAddressEntry(sessionClaims?.emails?.[0]),
  ]);
}

function getPrimaryPhoneFromClaims(sessionClaims) {
  return pickFirstString([
    sessionClaims?.phone_number,
    sessionClaims?.phone,
    sessionClaims?.primary_phone_number,
    getPhoneFromEntry(sessionClaims?.phone_numbers?.[0]),
  ]);
}

function getDisplayNameFromClaims(sessionClaims, fallbackEmail) {
  return pickFirstString([
    sessionClaims?.full_name,
    sessionClaims?.name,
    [sessionClaims?.first_name, sessionClaims?.last_name]
      .filter(Boolean)
      .join(" "),
    [sessionClaims?.given_name, sessionClaims?.family_name]
      .filter(Boolean)
      .join(" "),
    fallbackEmail?.split("@")[0],
    "SwasthAI User",
  ]);
}

async function getClerkProfile(userId, sessionClaims) {
  const claimedEmail = getPrimaryEmailFromClaims(sessionClaims)?.toLowerCase();

  if (claimedEmail) {
    return {
      email: claimedEmail,
      phone: getPrimaryPhoneFromClaims(sessionClaims),
      displayName: getDisplayNameFromClaims(sessionClaims, claimedEmail),
    };
  }

  const clerkUser = await clerkClient.users.getUser(userId);
  const email = getPrimaryEmail(clerkUser)?.toLowerCase();

  if (!email) {
    throw new Error("Clerk user is missing a primary email address");
  }

  return {
    email,
    phone: getPrimaryPhone(clerkUser),
    displayName: getDisplayName(clerkUser, email),
  };
}

async function syncClerkUser(userId, sessionClaims) {
  try {
    const profile = await getClerkProfile(userId, sessionClaims);
    console.log("  → Getting/creating user for:", profile.email);

    const existingUser =
      (await User.findOne({ clerkId: userId })) ||
      (await User.findOne({ email: profile.email }));

    if (existingUser) {
      console.log("  → User found, updating...");
      existingUser.clerkId = userId;
      existingUser.email = profile.email;
      existingUser.name = existingUser.name || profile.displayName;
      existingUser.phone = existingUser.phone || profile.phone;
      await existingUser.save();
      console.log("  ✓ User updated");
      return existingUser;
    }

    console.log("  → Creating new user...");
    const newUser = await User.create({
      clerkId: userId,
      name: profile.displayName,
      email: profile.email,
      phone: profile.phone,
      preferences: {
        language: "en",
      },
    });
    console.log("  ✓ User created");
    return newUser;
  } catch (error) {
    console.error("  ✗ Error syncing user:", error.message);
    throw error;
  }
}

function getClerkSessionToken(req) {
  const authorizationHeader = req.headers.authorization;

  if (
    typeof authorizationHeader === "string" &&
    authorizationHeader.toLowerCase().startsWith("bearer ")
  ) {
    return authorizationHeader.slice(7).trim();
  }

  const forwardedToken = req.headers["x-clerk-auth-token"];

  if (Array.isArray(forwardedToken)) {
    return forwardedToken[0]?.trim() || "";
  }

  return typeof forwardedToken === "string" ? forwardedToken.trim() : "";
}

function formatVerificationErrors(errors) {
  return errors
    .map(
      (error) => error?.reason || error?.message || "unknown Clerk token error",
    )
    .join("; ");
}

async function resolveClerkAuth(req) {
  try {
    const { userId, sessionClaims } = getAuth(req, { acceptsToken: "any" });

    if (userId) {
      console.log("✓ Auth resolved via Clerk middleware, userId:", userId);
      return {
        userId,
        sessionClaims: sessionClaims || null,
      };
    }
    console.log(
      "✗ Clerk middleware didn't resolve auth, falling back to token verification",
    );
  } catch (error) {
    console.error("✗ Clerk request auth lookup error:", error.message);
  }

  const token = getClerkSessionToken(req);

  if (!token) {
    console.log(
      "✗ No token found in Authorization header or x-clerk-auth-token",
    );
    return null;
  }

  console.log("✓ Token extracted, attempting verification...");

  const secretKey = getClerkSecretKey();
  const jwtKey = getClerkJwtKey();

  if (!secretKey) {
    console.error("✗ CLERK_SECRET_KEY not configured!");
    return null;
  }

  const { data, errors } = await verifyToken(token, {
    secretKey,
    jwtKey: jwtKey || undefined,
  });

  if (errors?.length) {
    console.error(
      "✗ Clerk token verification failed:",
      formatVerificationErrors(errors),
    );
    console.error("  Token (first 50 chars):", token.substring(0, 50) + "...");
    return null;
  }

  if (!data?.sub) {
    console.error("✗ Token verified but missing userId (sub claim):", data);
    return null;
  }

  console.log("✓ Token verified successfully, userId:", data.sub);
  return {
    userId: data.sub,
    sessionClaims: data,
  };
}

export const protect = async (req, res, next) => {
  if (!isClerkServerConfigured()) {
    console.error("✗ Clerk not configured:", getClerkConfigError());
    return res.status(503).json({
      success: false,
      message: `Authentication is not configured on the server. ${getClerkConfigError()}`,
    });
  }

  try {
    console.log(`\n→ Protecting ${req.method} ${req.path}`);
    const resolvedAuth = await resolveClerkAuth(req);

    if (!resolvedAuth?.userId) {
      console.log("✗ Auth resolution returned no userId, rejecting request");
      return res.status(401).json({
        success: false,
        message: "Not authorized - Clerk session required",
      });
    }

    console.log("✓ Auth resolved, syncing user to database...");
    req.user = await syncClerkUser(
      resolvedAuth.userId,
      resolvedAuth.sessionClaims,
    );
    console.log("✓ User synced successfully, user ID:", req.user._id);
    next();
  } catch (error) {
    console.error("✗ Protected auth error:", {
      message: error.message,
      stack: error.stack,
    });
    res.status(401).json({
      success: false,
      message: "Not authorized - invalid Clerk session",
    });
  }
};

// Optional auth - doesn't fail if no token
export const optionalAuth = async (req, res, next) => {
  if (!isClerkServerConfigured()) {
    next();
    return;
  }

  try {
    const resolvedAuth = await resolveClerkAuth(req);

    if (resolvedAuth?.userId) {
      req.user = await syncClerkUser(
        resolvedAuth.userId,
        resolvedAuth.sessionClaims,
      );
    }
  } catch (error) {
    console.error("Optional Clerk auth sync failed:", error);
  }
  next();
};
