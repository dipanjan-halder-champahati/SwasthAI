import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";
const LEGACY_TOKEN_STORAGE_KEY = "swasthai_token";
let authTokenGetter = null;
let cachedAuthToken = null;

function normalizeToken(token) {
  if (typeof token !== "string") {
    return null;
  }

  const trimmedToken = token.trim();
  return trimmedToken || null;
}

function clearLegacyToken() {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage cleanup failures so requests can continue.
  }
}

async function getClerkToken() {
  const fallbackToken = normalizeToken(cachedAuthToken);

  if (!authTokenGetter) {
    return fallbackToken;
  }

  try {
    const freshToken = normalizeToken(
      await authTokenGetter({ skipCache: true }),
    );

    if (freshToken) {
      cachedAuthToken = freshToken;
      return freshToken;
    }

    const cachedGetterToken = normalizeToken(await authTokenGetter());

    if (cachedGetterToken) {
      cachedAuthToken = cachedGetterToken;
      return cachedGetterToken;
    }
  } catch (error) {
    console.error("Failed to read Clerk session token:", error);
  }

  return fallbackToken;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60s for OCR/AI calls
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export function registerAuthTokenGetter(getToken) {
  authTokenGetter = typeof getToken === "function" ? getToken : null;
}

export function primeAuthToken(token) {
  cachedAuthToken = normalizeToken(token);
}

export function clearAuthToken() {
  cachedAuthToken = null;
}

clearLegacyToken();

// Request interceptor for auth token
api.interceptors.request.use(
  async (config) => {
    clearLegacyToken();

    const token = await getClerkToken();
    config.headers = config.headers || {};
    config.withCredentials = true;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers["x-clerk-auth-token"] = token;
      console.log(
        `[API] ${config.method?.toUpperCase()} ${config.url} → Token attached (${token.substring(0, 30)}...)`,
      );
    } else {
      delete config.headers.Authorization;
      delete config.headers["x-clerk-auth-token"];
      console.warn(
        `[API] ${config.method?.toUpperCase()} ${config.url} → No token available`,
      );
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`[API] Response ${response.status}:`, response.config.url);
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;
    const message = error.response?.data?.message;

    console.error(
      `[API] Error ${status} on ${error.config?.method?.toUpperCase()} ${url}:`,
      message,
    );

    if (status === 401) {
      console.warn("[AUTH] 401 Unauthorized - clearing auth state");
      localStorage.removeItem("swasthai_user");
      clearLegacyToken();
      clearAuthToken();
    }
    return Promise.reject(error);
  },
);

export default api;

// API helper functions
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  signup: (userData) => api.post("/auth/signup", userData),
  getProfile: () => api.get("/auth/profile"),
  updateProfile: (data) => api.put("/auth/profile", data),
};

export const prescriptionAPI = {
  analyze: (formData) =>
    api.post("/prescription/analyze", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getHistory: () => api.get("/prescription/history"),
  getById: (id) => api.get(`/prescription/${id}`),
};

export const symptomAPI = {
  check: (data) => api.post("/symptoms/check", data),
  getHistory: () => api.get("/symptoms/history"),
};

export const reminderAPI = {
  create: (data) => api.post("/reminders", data),
  getAll: () => api.get("/reminders"),
  getToday: () => api.get("/reminders/today"),
  update: (id, data) => api.put(`/reminders/${id}`, data),
  delete: (id) => api.delete(`/reminders/${id}`),
};

export const healthAPI = {
  getMemory: () => api.get("/health/memory"),
  getSummary: () => api.get("/health/summary"),
};
