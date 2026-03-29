const fallbackCopy = {
  quota_exceeded:
    "Live AI quota is exhausted right now. Showing a safe fallback response instead.",
  auth_error:
    "Live AI credentials were rejected. Showing a safe fallback response instead.",
  network_error:
    "Live AI is temporarily unreachable. Showing a safe fallback response instead.",
  invalid_json:
    "Live AI returned an unreadable answer. Showing a safe fallback response instead.",
  empty_response:
    "Live AI returned an empty answer. Showing a safe fallback response instead.",
  provider_error:
    "Live AI is temporarily unavailable. Showing a safe fallback response instead.",
  not_configured:
    "Live AI is not configured yet. Showing demo guidance instead.",
};

export function getAiFallbackToast(reason) {
  return fallbackCopy[reason] || fallbackCopy.provider_error;
}
