import type { NextRequest } from "next/server";
import { AUTH_TOKEN_COOKIE } from "./constants";

/**
 * Gets the authentication token from the request cookies
 * @param request - The Next.js request object
 * @returns The auth token value or null if not found
 */
export function getAuthToken(request: NextRequest): string | null {
  const token = request.cookies.get(AUTH_TOKEN_COOKIE);
  return token?.value || null;
}
