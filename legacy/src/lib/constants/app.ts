/**
 * Application-wide constants.
 * Keep environment-specific values in .env files, not here.
 */

export const APP_NAME = "Kairozi";
export const APP_DESCRIPTION =
  "Transformez vos conversations en recettes encaissées";
export const APP_TAGLINE_EN =
  "Turn your conversations into collected revenue";
export const APP_VERSION = "0.1.0";
export const DEFAULT_WORKSPACE_ID = "f7d05015-fecc-4602-816c-ad5bf96e144f";

/**
 * Route paths used across the application.
 * Centralised here to avoid magic strings.
 */
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
  DASHBOARD: "/dashboard",
} as const;

const DEFAULT_ADMIN_EMAILS = ["codercoderdev@gmail.com"];

/**
 * Checks whether the current authenticated user holds Super Admin privileges
 * required for admin.kairozi.com and /admin routes.
 * Restricted strictly to codercoderdev@gmail.com (plus optional ADMIN_EMAILS).
 */
export function isSuperAdminUser(
  user: {
    email?: string | null;
    app_metadata?: Record<string, unknown>;
    user_metadata?: Record<string, unknown>;
  } | null | undefined,
  _demoRole?: string | null
): boolean {
  if (!user?.email) return false;

  const configuredAdmins = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const allowedEmails = new Set([...DEFAULT_ADMIN_EMAILS, ...configuredAdmins]);

  return allowedEmails.has(user.email.toLowerCase());
}
