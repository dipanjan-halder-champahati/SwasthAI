import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  useAuth as useClerkAuth,
  useClerk,
  useSession,
  useUser,
} from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api, {
  clearAuthToken,
  primeAuthToken,
  registerAuthTokenGetter,
} from "../services/api";
import { isClerkPublishableKeyConfigured } from "../utils/clerkConfig";

const AuthContext = createContext();
const USER_STORAGE_KEY = "swasthai_user";
const BACKEND_SYNC_RETRY_DELAYS = [0, 400, 1000];

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error("Failed to read stored auth user:", error);
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
}

function persistUser(user) {
  if (!user) {
    localStorage.removeItem(USER_STORAGE_KEY);
    return;
  }

  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

function clearStoredUser() {
  localStorage.removeItem(USER_STORAGE_KEY);
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function resolveSessionToken(readToken) {
  if (typeof readToken !== "function") {
    return null;
  }

  const freshToken = await readToken({ skipCache: true });

  if (typeof freshToken === "string" && freshToken.trim()) {
    return freshToken.trim();
  }

  const cachedToken = await readToken();

  if (typeof cachedToken === "string" && cachedToken.trim()) {
    return cachedToken.trim();
  }

  return null;
}

function getPrimaryEmail(clerkUser) {
  return (
    clerkUser?.primaryEmailAddress?.emailAddress ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    ""
  );
}

function getPrimaryPhone(clerkUser) {
  return (
    clerkUser?.primaryPhoneNumber?.phoneNumber ||
    clerkUser?.phoneNumbers?.[0]?.phoneNumber ||
    ""
  );
}

function buildFallbackUser(clerkUser) {
  const email = getPrimaryEmail(clerkUser);
  const name =
    clerkUser?.fullName?.trim() ||
    [clerkUser?.firstName, clerkUser?.lastName].filter(Boolean).join(" ") ||
    email.split("@")[0] ||
    "SwasthAI User";

  return {
    _id: clerkUser?.id,
    clerkId: clerkUser?.id,
    name,
    email,
    phone: getPrimaryPhone(clerkUser),
    age: null,
    gender: "",
    chronicConditions: [],
    allergies: [],
    preferences: {
      language: "en",
      notificationsEnabled: true,
      profileIntakeCompleted: false,
    },
  };
}

function createUnsupportedResponse() {
  return {
    success: false,
    message:
      "Clerk is not configured yet. Add your Clerk keys in client/.env and server/.env.",
  };
}

function UnconfiguredAuthProvider({ children }) {
  const value = useMemo(
    () => ({
      user: null,
      loading: false,
      isAuthenticated: false,
      isClerkConfigured: false,
      login: async () => createUnsupportedResponse(),
      signup: async () => createUnsupportedResponse(),
      logout: async () => {
        clearStoredUser();
      },
      updateProfile: async () => createUnsupportedResponse(),
      demoLogin: () => createUnsupportedResponse(),
    }),
    [],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function ClerkBackedAuthProvider({ children }) {
  const { isLoaded: isAuthLoaded, isSignedIn } = useClerkAuth();
  const { user: clerkUser, isLoaded: isUserLoaded } = useUser();
  const { session, isLoaded: isSessionLoaded } = useSession();
  const { signOut } = useClerk();
  const [user, setUser] = useState(() => readStoredUser());
  const [loading, setLoading] = useState(true);
  const lastSyncedClerkId = useRef(null);

  useEffect(() => {
    if (!isSessionLoaded) {
      return;
    }

    if (!session) {
      registerAuthTokenGetter(null);
      clearAuthToken();
      return;
    }

    registerAuthTokenGetter(async (options) => {
      const token = await session.getToken(options);
      console.log(
        "[AUTH] Token registered from session:",
        token ? `${token.substring(0, 30)}...` : "null",
      );
      return token;
    });
  }, [isSessionLoaded, session]);

  useEffect(
    () => () => {
      registerAuthTokenGetter(null);
      clearAuthToken();
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;

    if (!isSessionLoaded || !isSignedIn || !session) {
      return () => {
        cancelled = true;
      };
    }

    const primeSessionToken = async () => {
      const token = await resolveSessionToken((options) =>
        session.getToken(options),
      );

      if (!cancelled && token) {
        primeAuthToken(token);
      }
    };

    primeSessionToken();

    return () => {
      cancelled = true;
    };
  }, [isSessionLoaded, isSignedIn, session]);

  useEffect(() => {
    if (!isAuthLoaded || !isSessionLoaded || !isUserLoaded) {
      return;
    }

    if (!isSignedIn || !clerkUser || !session) {
      clearAuthToken();
      clearStoredUser();
      setUser(null);
      setLoading(false);
      lastSyncedClerkId.current = null;
      return;
    }

    if (
      lastSyncedClerkId.current === clerkUser.id &&
      user?.clerkId === clerkUser.id
    ) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const syncUser = async () => {
      setLoading(true);
      let syncedUser = null;
      let lastError = null;

      for (const delay of BACKEND_SYNC_RETRY_DELAYS) {
        if (delay > 0) {
          await wait(delay);
        }

        if (cancelled) {
          return;
        }

        try {
          const token = await resolveSessionToken((options) =>
            session.getToken(options),
          );

          if (token) {
            primeAuthToken(token);
            console.log(
              "[AUTH] Syncing user with backend using token:",
              token.substring(0, 30) + "...",
            );
          } else {
            console.warn("[AUTH] No token available for user sync");
          }

          const response = await api.get("/auth/profile", {
            withCredentials: true,
            headers: token
              ? {
                  Authorization: `Bearer ${token}`,
                  "x-clerk-auth-token": token,
                }
              : undefined,
          });

          syncedUser = response.data.user;
          console.log("[AUTH] ✓ User synced successfully:", syncedUser.email);
          break;
        } catch (error) {
          lastError = error;
          console.error(
            `[AUTH] Sync attempt failed (delay: ${delay}ms):`,
            error.response?.status,
            error.response?.data?.message,
          );
        }
      }

      if (cancelled) {
        return;
      }

      if (syncedUser) {
        persistUser(syncedUser);
        setUser(syncedUser);
        lastSyncedClerkId.current = clerkUser.id;
      } else {
        console.error(
          "[AUTH] ✗ Failed to sync Clerk user after all retries:",
          lastError?.message,
        );
        const fallbackUser = buildFallbackUser(clerkUser);
        persistUser(fallbackUser);
        setUser(fallbackUser);
        lastSyncedClerkId.current = null;
      }

      setLoading(false);
    };

    syncUser();

    return () => {
      cancelled = true;
    };
  }, [
    clerkUser,
    isAuthLoaded,
    isSessionLoaded,
    isSignedIn,
    isUserLoaded,
    session,
    user?.clerkId,
  ]);

  const updateProfile = async (profileData) => {
    try {
      const response = await api.put("/auth/profile", profileData);
      const updatedUser = response.data.user;

      persistUser(updatedUser);
      setUser(updatedUser);

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Update failed";
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await signOut();
    } finally {
      registerAuthTokenGetter(null);
      clearAuthToken();
      clearStoredUser();
      setUser(null);
      lastSyncedClerkId.current = null;
      toast.success("Logged out successfully");
    }
  };

  const value = useMemo(
    () => ({
      user,
      loading: loading || !isAuthLoaded || !isSessionLoaded || !isUserLoaded,
      isAuthenticated: isSignedIn && !!user,
      isClerkConfigured: true,
      login: async () => ({
        success: false,
        message: "Use the Clerk sign-in form on the /login page.",
      }),
      signup: async () => ({
        success: false,
        message: "Use the Clerk sign-up form on the /signup page.",
      }),
      logout,
      updateProfile,
      demoLogin: () => ({
        success: false,
        message:
          "Demo login is disabled while Clerk authentication is enabled.",
      }),
    }),
    [
      isAuthLoaded,
      isSessionLoaded,
      isSignedIn,
      isUserLoaded,
      loading,
      logout,
      updateProfile,
      user,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function AuthProvider({ children }) {
  if (!isClerkPublishableKeyConfigured()) {
    return <UnconfiguredAuthProvider>{children}</UnconfiguredAuthProvider>;
  }

  return <ClerkBackedAuthProvider>{children}</ClerkBackedAuthProvider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
