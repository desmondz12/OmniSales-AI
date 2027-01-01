import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSuperAdminUser } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

function clearTempAuthCookies(response: NextResponse) {
  const clearOpts = { path: "/", maxAge: 0, sameSite: "lax" as const };
  response.cookies.set("kairozi_auth_mode", "", clearOpts);
  response.cookies.set("kairozi_pending_business_name", "", clearOpts);
  response.cookies.set("kairozi_auth_next", "", clearOpts);
}

function redirectWithCookies(
  target: string,
  cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>,
  clearTemp = true
) {
  const response = NextResponse.redirect(target);
  cookiesToSet.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options);
  });
  if (clearTemp) {
    clearTempAuthCookies(response);
  }
  return response;
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const oauthErrorDesc = searchParams.get("error_description");

  const forwardedHost = request.headers.get("x-forwarded-host");
  const isLocalEnv = process.env.NODE_ENV === "development";
  const baseUrl =
    !isLocalEnv && forwardedHost ? `https://${forwardedHost}` : origin;

  if (oauthError) {
    const errUrl = new URL("/login", baseUrl);
    errUrl.searchParams.set("error", oauthError);
    if (oauthErrorDesc) {
      errUrl.searchParams.set("error_description", oauthErrorDesc);
    }
    const resp = NextResponse.redirect(errUrl.toString());
    clearTempAuthCookies(resp);
    return resp;
  }

  const modeCookie = request.cookies.get("kairozi_auth_mode")?.value;
  const authMode = modeCookie || searchParams.get("mode") || "login";

  const rawPendingBusiness = request.cookies.get(
    "kairozi_pending_business_name"
  )?.value;
  let pendingBusinessName = "";
  if (rawPendingBusiness) {
    try {
      pendingBusinessName = decodeURIComponent(rawPendingBusiness).trim();
    } catch {
      pendingBusinessName = rawPendingBusiness.trim();
    }
  }

  const rawNextCookie = request.cookies.get("kairozi_auth_next")?.value;
  let nextParam = searchParams.get("next") || "";
  if (!nextParam && rawNextCookie) {
    try {
      nextParam = decodeURIComponent(rawNextCookie);
    } catch {
      nextParam = rawNextCookie;
    }
  }

  const host = (forwardedHost || new URL(origin).host)
    .split(":")[0]
    .toLowerCase();
  const defaultNext =
    host === "admin.kairozi.com" || host === "dashboard.kairozi.com"
      ? "/"
      : "/dashboard";
  const next =
    nextParam &&
    nextParam.startsWith("/") &&
    !nextParam.startsWith("/login") &&
    !nextParam.startsWith("/signup")
      ? nextParam
      : defaultNext;

  if (!code) {
    const resp = NextResponse.redirect(
      `${baseUrl}/login?error=auth_exchange_failed`
    );
    clearTempAuthCookies(resp);
    return resp;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    const resp = NextResponse.redirect(
      `${baseUrl}/login?error=server_config_error`
    );
    clearTempAuthCookies(resp);
    return resp;
  }

  // Buffer cookies written by Supabase so they are guaranteed to be set on the 302 redirect.
  const cookiesToSet: Array<{
    name: string;
    value: string;
    options?: Record<string, unknown>;
  }> = [];

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(list) {
        list.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          cookiesToSet.push({ name, value, options });
        });
      },
    },
  });

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data?.user) {
    const errUrl = new URL("/login", baseUrl);
    errUrl.searchParams.set("error", "auth_exchange_failed");
    errUrl.searchParams.set(
      "error_description",
      error?.message || "Could not verify your Google sign-in."
    );
    return redirectWithCookies(errUrl.toString(), cookiesToSet);
  }

  const user = data.user;
  const metadata = (user.user_metadata || {}) as Record<string, unknown>;
  const existingBusinessName =
    typeof metadata.business_name === "string"
      ? metadata.business_name.trim()
      : "";
  const isOnboarded = Boolean(metadata.kairozi_onboarded);
  const isAdmin = isSuperAdminUser(user);

  const createdMs = new Date(user.created_at).getTime();
  const isJustCreated =
    Number.isFinite(createdMs) && Date.now() - createdMs < 120_000;

  // ── 1. Login flow: reject unregistered Google accounts ──
  if (
    authMode === "login" &&
    isJustCreated &&
    !existingBusinessName &&
    !isOnboarded &&
    !isAdmin
  ) {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore sign-out errors while cleaning up.
    }

    try {
      const adminClient = createAdminClient();
      if (adminClient) {
        await adminClient.auth.admin.deleteUser(user.id);
      }
    } catch {
      // Ignore cleanup errors if service key unavailable.
    }

    const errUrl = new URL("/login", baseUrl);
    errUrl.searchParams.set("error", "account_not_found");
    errUrl.searchParams.set(
      "error_description",
      "No Kairozi account found for this Google email. Please sign up first."
    );

    const rejectResp = NextResponse.redirect(errUrl.toString());
    // Ensure no Supabase session cookies survive on the rejected login response.
    cookiesToSet.forEach(({ name }) => {
      rejectResp.cookies.set(name, "", { path: "/", maxAge: 0 });
    });
    request.cookies.getAll().forEach(({ name }) => {
      if (name.startsWith("sb-")) {
        rejectResp.cookies.set(name, "", { path: "/", maxAge: 0 });
      }
    });
    clearTempAuthCookies(rejectResp);
    return rejectResp;
  }

  // ── 2. Signup flow: attach business name provided before Google OAuth ──
  if (authMode === "signup" && pendingBusinessName) {
    await supabase.auth.updateUser({
      data: {
        business_name: pendingBusinessName,
        kairozi_onboarded: true,
      },
    });
    return redirectWithCookies(`${baseUrl}${next}`, cookiesToSet);
  }

  // ── 3. Safety net: require business name before entering the client dashboard ──
  if (!existingBusinessName && !isAdmin) {
    return redirectWithCookies(`${baseUrl}/onboarding`, cookiesToSet);
  }

  return redirectWithCookies(`${baseUrl}${next}`, cookiesToSet);
}
