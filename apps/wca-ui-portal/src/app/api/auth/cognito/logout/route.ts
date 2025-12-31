import { NextRequest, NextResponse } from "next/server";
import { AUTH_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/auth/constants";

export async function GET(req: NextRequest) {
  const cognitoDomain = process.env.COGNITO_DOMAIN;
  const clientId = process.env.COGNITO_CLIENT_ID;
  const logoutRedirectUri = `${req.nextUrl.origin}`;

  const redirectResponse =
    cognitoDomain && clientId
      ? NextResponse.redirect(
          new URL(
            `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutRedirectUri)}`,
          ),
        )
      : NextResponse.redirect(new URL("/", req.url));

  redirectResponse.cookies.delete(AUTH_TOKEN_COOKIE);
  redirectResponse.cookies.delete(REFRESH_TOKEN_COOKIE);

  return redirectResponse;
}
