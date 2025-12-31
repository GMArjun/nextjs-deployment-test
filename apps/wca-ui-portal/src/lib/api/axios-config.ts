import https from "https";

/**
 * Creates a reusable HTTPS agent that doesn't reject unauthorized certificates
 * This is useful for development environments with self-signed certificates
 */
export function createHttpsAgent(): https.Agent {
  return new https.Agent({
    rejectUnauthorized: false,
  });
}

/**
 * Gets required environment variables for API calls
 * Throws an error if any required variable is missing
 */
export function getApiConfig(): {
  apiBaseUrl: string;
  apiKey: string;
} {
  const apiBaseUrl = process.env.API_BASE_URL;
  const apiKey = process.env.X_API_KEY;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL environment variable is not set");
  }

  if (!apiKey) {
    throw new Error("X_API_KEY environment variable is not set");
  }

  return { apiBaseUrl, apiKey };
}

/**
 * Builds request headers with authentication token
 * @param apiKey - The API key to include in headers
 * @param authToken - Optional authentication token to include as Bearer token
 * @param additionalHeaders - Additional headers to merge in
 * @returns Headers object for axios request
 */
export function buildHeaders(
  apiKey: string,
  authToken: string | null,
  additionalHeaders: Record<string, string> = {},
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-Api-Key": apiKey,
    ...additionalHeaders,
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  return headers;
}

/**
 * Type for axios errors
 */
export interface AxiosErrorType {
  response?: {
    data?: unknown;
    status?: number;
  };
  message?: string;
}

/**
 * Handles axios errors and returns a formatted error response
 * @param err - The error caught from axios
 * @param defaultMessage - Default error message if no specific error is found
 * @returns NextResponse with error details
 */
export function handleAxiosError(
  err: unknown,
  defaultMessage: string = "Internal Server Error",
): {
  error: unknown;
  status: number;
} {
  const axiosError = err as AxiosErrorType;
  const errorData =
    axiosError.response?.data || axiosError.message || defaultMessage;
  const status = axiosError.response?.status || 500;

  console.error("API Error:", errorData);

  return {
    error: errorData,
    status,
  };
}
