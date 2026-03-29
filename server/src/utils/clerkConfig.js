const PLACEHOLDER_MARKERS = ["replace", "your_", "placeholder", "example"];

function hasPlaceholderMarker(value) {
  const normalizedValue = value.toLowerCase();
  return PLACEHOLDER_MARKERS.some((marker) =>
    normalizedValue.includes(marker),
  );
}

function isConfiguredValue(value, allowedPrefixes) {
  if (!value) {
    return false;
  }

  const normalizedValue = value.trim().toLowerCase();
  if (!normalizedValue || hasPlaceholderMarker(normalizedValue)) {
    return false;
  }

  return allowedPrefixes.some((prefix) => normalizedValue.startsWith(prefix));
}

export function getClerkPublishableKey() {
  return (
    process.env.CLERK_PUBLISHABLE_KEY
    || process.env.VITE_CLERK_PUBLISHABLE_KEY
    || ""
  ).trim();
}

export function getClerkSecretKey() {
  return (process.env.CLERK_SECRET_KEY || "").trim();
}

export function getClerkJwtKey() {
  const jwtKey = (process.env.CLERK_JWT_KEY || "").trim();

  if (!jwtKey || hasPlaceholderMarker(jwtKey.toLowerCase())) {
    return "";
  }

  return jwtKey;
}

export function isClerkServerConfigured() {
  return (
    isConfiguredValue(getClerkPublishableKey(), ["pk_test_", "pk_live_"])
    && isConfiguredValue(getClerkSecretKey(), ["sk_test_", "sk_live_"])
  );
}

export function getClerkConfigError() {
  const publishableKey = getClerkPublishableKey();
  const secretKey = getClerkSecretKey();

  if (!publishableKey) {
    return "Set CLERK_PUBLISHABLE_KEY in server/.env.";
  }

  if (!secretKey) {
    return "Set CLERK_SECRET_KEY in server/.env.";
  }

  if (!isClerkServerConfigured()) {
    return "Replace the placeholder Clerk keys in server/.env with real values.";
  }

  return "";
}
