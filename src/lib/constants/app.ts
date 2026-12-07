/**
 * Application-wide constants.
 * Keep environment-specific values in .env files, not here.
 */

export const APP_NAME = "Kairozi";
export const APP_DESCRIPTION =
  "AI-powered sales, CRM and collections platform";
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

const DEFAULT_ADMIN_EMAILS = [
  "codercoderdev@gmail.com",
  "admin@kairozi.com",
  "admin@omnisales.cm",
];

/**
 * Checks whether the current user/session holds Super Admin privileges
 * required for admin.kairozi.com and /admin routes.
 */
export function isSuperAdminUser(
  user: {
    email?: string | null;
    app_metadata?: Record<string, unknown>;
    user_metadata?: Record<string, unknown>;
  } | null | undefined,
  demoRole?: string | null
): boolean {
  if (demoRole === "super_admin") return true;
  if (!user) return false;

  const appRole = user.app_metadata?.role;
  const userRole = user.user_metadata?.role;
  if (
    appRole === "super_admin" ||
    appRole === "admin" ||
    userRole === "super_admin"
  ) {
    return true;
  }

  const configuredAdmins = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const allowedEmails = new Set([...DEFAULT_ADMIN_EMAILS, ...configuredAdmins]);

  return Boolean(user.email && allowedEmails.has(user.email.toLowerCase()));
}
