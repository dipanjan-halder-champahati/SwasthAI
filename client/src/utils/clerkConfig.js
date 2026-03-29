const PLACEHOLDER_MARKERS = ["replace", "your_", "placeholder", "example"];

export function getClerkPublishableKey() {
  return import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim() || "";
}

export function isClerkPublishableKeyConfigured(key = getClerkPublishableKey()) {
  if (!key) {
    return false;
  }

  const normalizedKey = key.toLowerCase();
  const hasExpectedPrefix =
    normalizedKey.startsWith("pk_test_") || normalizedKey.startsWith("pk_live_");

  if (!hasExpectedPrefix) {
    return false;
  }

  return !PLACEHOLDER_MARKERS.some((marker) => normalizedKey.includes(marker));
}
