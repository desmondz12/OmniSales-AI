export const APP_NAME = "Kairozi";
export const APP_TAGLINE = "Turn your conversations into collected revenue";
export const APP_DOMAIN = "https://kairozi.com";
export const DASHBOARD_URL = "https://dashboard.kairozi.com";
export const ADMIN_URL = "https://admin.kairozi.com";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  DASHBOARD: "/dashboard",
  ADMIN: "/admin",
} as const;

export const DEFAULT_ADMIN_EMAILS = ["codercoderdev@gmail.com"] as const;

/**
 * Checks whether the current authenticated user holds Super Admin privileges
 * required for admin.kairozi.com and /admin routes.
 * Restricted strictly to codercoderdev@gmail.com (plus optional ADMIN_EMAILS env).
 */
export function isSuperAdminUser(
  user?: { email?: string | null } | null
): boolean {
  if (!user?.email) return false;

  const configuredAdmins = (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const allowedEmails = new Set<string>([
    ...DEFAULT_ADMIN_EMAILS,
    ...configuredAdmins,
  ]);

  return allowedEmails.has(user.email.toLowerCase());
}
