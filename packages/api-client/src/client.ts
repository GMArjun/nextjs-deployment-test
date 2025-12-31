import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

// Type definition for runtime environment variables injected by Kubernetes ConfigMap
interface RuntimeEnv {
  API_BASE_URL?: string;
  X_API_KEY?: string;
  [key: string]: string | undefined;
}

// Extend Window interface to include runtime environment
declare global {
  interface Window {
    __RUNTIME_ENV__?: RuntimeEnv;
  }
}

function getApiBaseURL(): string | undefined {
  if (typeof window !== "undefined" && window.__RUNTIME_ENV__?.API_BASE_URL) {
    return window.__RUNTIME_ENV__.API_BASE_URL;
  }
  return process.env.API_BASE_URL;
}

function getXApiKey(): string | undefined {
  if (typeof window !== "undefined" && window.__RUNTIME_ENV__?.X_API_KEY) {
    return window.__RUNTIME_ENV__.X_API_KEY;
  }
  return process.env.X_API_KEY;
}

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  adapter: "fetch",
  baseURL: getApiBaseURL(),
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "X-Api-Key": getXApiKey() || "",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    config.headers["X-Api-Key"] = getXApiKey() || "";

    // Add auth token if available
    const token = getAuthToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;

    if (process.env.NODE_ENV === "development") {
      console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === "development") {
      console.log(`✅ API Response: ${response.config.url}`, response.data);
    }
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          console.error("Unauthorized - please login");
          handleUnauthorized();
          break;
        case 403:
          console.error("Forbidden");
          break;
        case 404:
          console.error("Not Found");
          break;
        case 500:
          console.error("Server Error");
          break;
        default:
          console.error(`API Error ${status}`, data);
      }
    } else if (error.request) {
      console.error("Network error");
    }

    return Promise.reject(error);
  },
);

// Helper functions
function getAuthToken(): string | null {
  if (typeof window === "undefined" || typeof localStorage === "undefined")
    return null;
  return localStorage.getItem("authToken");
}

function handleUnauthorized(): void {
  if (typeof window === "undefined" || typeof localStorage === "undefined")
    return;
  localStorage.removeItem("authToken");
}

export default apiClient;

export type { AxiosRequestConfig, AxiosError, AxiosResponse } from "axios";
