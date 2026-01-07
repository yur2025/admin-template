/**
 * Authentication utility module following SOLID principles.
 * Single Responsibility: Handles session token retrieval and validation.
 * Open-Closed: Can be extended for additional auth logic without modification.
 * Dependency Inversion: Abstracts cookie handling for flexibility.
 */

export function getValidSessionToken(): string | null {
  // Client-side cookie access using document.cookie
  const cookies = document.cookie.split(";").reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split("=");
    acc[key] = value;
    return acc;
  }, {} as Record<string, string>);

  const sessionToken = cookies["session-token"];

  // Basic validation: check if exists and not empty
  if (!sessionToken || sessionToken.trim() === "") {
    return null;
  }

  // Additional validation can be added here (e.g., JWT expiration check)
  // For now, return the token if valid
  return sessionToken;
}
