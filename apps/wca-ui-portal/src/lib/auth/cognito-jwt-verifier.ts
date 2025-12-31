import { CognitoJwtVerifier } from "aws-jwt-verify";

let verifierInstance: ReturnType<typeof CognitoJwtVerifier.create> | null =
  null;

/**
 * Gets or creates a singleton Cognito JWT verifier instance
 * This instance is cached and reused for better performance
 */
function getVerifier() {
  if (verifierInstance) {
    return verifierInstance;
  }

  const userPoolId = process.env.COGNITO_USER_POOL_ID;
  const clientId = process.env.COGNITO_CLIENT_ID;

  if (!userPoolId || !clientId) {
    throw new Error(
      "Missing Cognito configuration: COGNITO_USER_POOL_ID and COGNITO_CLIENT_ID are required",
    );
  }

  verifierInstance = CognitoJwtVerifier.create({
    userPoolId,
    tokenUse: "id",
    clientId: clientId,
  });

  return verifierInstance;
}

/**
 * Verifies a JWT token from Cognito
 * @param tokenValue - The JWT token string to verify
 * @returns Promise<boolean> - true if token is valid, false otherwise
 */
export async function verifyToken(tokenValue: string): Promise<boolean> {
  try {
    const verifier = getVerifier();
    await verifier.verify(tokenValue);
    return true;
  } catch (error) {
    console.error("Token verification failed:", error);
    return false;
  }
}
