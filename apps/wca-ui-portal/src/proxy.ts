import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth/cognito-jwt-verifier";
import { AUTH_TOKEN_COOKIE } from "@/lib/auth/constants";

function buildCognitoAuthUrl(state: string): string | null {
  const clientId = process.env.COGNITO_CLIENT_ID;
  const cognitoDomain = process.env.COGNITO_DOMAIN;
  const appBaseUrl = process.env.APP_BASE_URL;

  if (!appBaseUrl) {
    console.error("APP_BASE_URL environment variable is required");
    return null;
  }

  const redirectUri = `${appBaseUrl}/api/auth/cognito/callback`;

  if (!clientId || !cognitoDomain) {
    return null;
  }

  const authUrl = new URL(`${cognitoDomain}/oauth2/authorize`);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "email openid phone");
  authUrl.searchParams.set("state", encodeURIComponent(state));
  return authUrl.toString();
}

function isProtectedRoute(pathname: string): boolean {
  return pathname === "/welcome" || pathname.startsWith("/wca");
}

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(AUTH_TOKEN_COOKIE);
  const pathname = request.nextUrl.pathname;

  // Helper function to redirect to Cognito OAuth with return destination
  const redirectToCognitoAuth = (destination: string) => {
    const authUrl = buildCognitoAuthUrl(destination);
    if (authUrl) {
      return NextResponse.redirect(authUrl);
    }
    console.error("Missing Cognito configuration in proxy");
    return NextResponse.redirect(
      new URL("/?error=server_configuration_error", request.url),
    );
  };

  // Handle root path
  if (pathname === "/") {
    if (token) {
      const isValid = await verifyToken(token.value);
      if (isValid) {
        return NextResponse.redirect(new URL("/welcome", request.url));
      }
    }
    // No token or invalid token - redirect to login
    return redirectToCognitoAuth("/welcome");
  }

  // Handle protected routes
  if (isProtectedRoute(pathname)) {
    if (!token) {
      return redirectToCognitoAuth(pathname);
    }

    const isValid = await verifyToken(token.value);
    if (!isValid) {
      return redirectToCognitoAuth(pathname);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|images).*)",
  ],
};
