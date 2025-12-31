import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { AUTH_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/auth/constants";

function redirectWithError(baseUrl: string, error: string): NextResponse {
  return NextResponse.redirect(
    new URL(`/?error=${encodeURIComponent(error)}`, baseUrl),
  );
}

function validateDestination(state: string | null): string {
  return state && (state.startsWith("/wca") || state.startsWith("/welcome"))
    ? state
    : "/welcome";
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code");
    const error = searchParams.get("error");
    const errorDescription = searchParams.get("error_description");
    const state = searchParams.get("state");

    if (error) {
      console.error("Cognito OAuth error:", error, errorDescription);
      return redirectWithError(req.url, errorDescription || error);
    }

    if (!code) {
      return redirectWithError(req.url, "missing_authorization_code");
    }

    const clientId = process.env.COGNITO_CLIENT_ID;
    const clientSecret = process.env.COGNITO_CLIENT_SECRET;
    const cognitoDomain = process.env.COGNITO_DOMAIN;
    const appBaseUrl = process.env.APP_BASE_URL;

    if (!clientId || !cognitoDomain) {
      console.error("Missing Cognito configuration");
      return redirectWithError(req.url, "server_configuration_error");
    }

    if (!appBaseUrl) {
      console.error("APP_BASE_URL environment variable is required");
      return redirectWithError(req.url, "server_configuration_error");
    }

    const redirectUri = `${appBaseUrl}/api/auth/cognito/callback`;

    // Exchange authorization code for tokens
    const tokenParams = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: clientId,
      code: code,
      redirect_uri: redirectUri,
    });
    if (clientSecret) {
      tokenParams.append("client_secret", clientSecret);
    }

    const tokenResponse = await axios.post(
      `${cognitoDomain}/oauth2/token`,
      tokenParams.toString(),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } },
    );

    const { id_token, refresh_token, expires_in } = tokenResponse.data;

    if (!id_token) {
      console.error("No id_token received from Cognito");
      return redirectWithError(req.url, "token_exchange_failed");
    }

    const destination = validateDestination(state);
    const response = NextResponse.redirect(new URL(destination, req.url));

    response.cookies.set(AUTH_TOKEN_COOKIE, id_token, {
      ...cookieOptions,
      maxAge: expires_in || 3600,
    });

    if (refresh_token) {
      response.cookies.set(REFRESH_TOKEN_COOKIE, refresh_token, {
        ...cookieOptions,
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (err: unknown) {
    const axiosError = err as {
      response?: { data?: { error_description?: string; error?: string } };
      message?: string;
    };
    console.error(
      "BFF callback error:",
      axiosError.response?.data || axiosError.message,
    );
    const errorMessage =
      axiosError.response?.data?.error_description ||
      axiosError.response?.data?.error ||
      axiosError.message ||
      "authentication_failed";
    return redirectWithError(req.url, errorMessage);
  }
}
