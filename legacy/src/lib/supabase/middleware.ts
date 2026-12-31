import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database";
import { isSuperAdminUser } from "@/lib/constants/app";

const SYSTEM_PASSTHROUGH_PREFIXES = ["/api/", "/auth/", "/pay/", "/privacy"];

function isPassthroughPath(pathname: string): boolean {
  return SYSTEM_PASSTHROUGH_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );
}

function rewritePreservingCookies(
  request: NextRequest,
  targetPathname: string,
  supabaseResponse: NextResponse
): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = targetPathname;
  const rewriteResponse = NextResponse.rewrite(url);
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    rewriteResponse.cookies.set(cookie.name, cookie.value, cookie);
  });
  return rewriteResponse;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Check Supabase session
  let user = null;
  try {
    const authResult = await supabase.auth.getUser();
    user = authResult.data?.user;
  } catch {
    // If Supabase connection fails, continue safely
  }

  const demoRole = request.cookies.get("omnisales_role")?.value;
  const isAuthenticated = Boolean(user || demoRole);
  const isAdmin = isSuperAdminUser(user, demoRole);

  const pathname = request.nextUrl.pathname;
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const hostname = rawHost.split(":")[0].toLowerCase();

  const isDashboardSubdomain = hostname === "dashboard.kairozi.com";
  const isAdminSubdomain = hostname === "admin.kairozi.com";

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/signup" ||
    pathname === "/forgot-password";

  // ── 1. admin.kairozi.com: Admin-only Command Center ──
  if (isAdminSubdomain) {
    if (isPassthroughPath(pathname)) {
      return supabaseResponse;
    }

    if (pathname === "/signup") {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }

    if (!isAuthenticated && !isAuthPage) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }

    if (isAuthenticated && !isAdmin) {
      return NextResponse.redirect(new URL("https://dashboard.kairozi.com/"));
    }

    if (isAuthenticated && isAdmin && isAuthPage) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.search = "";
      return NextResponse.redirect(url);
    }

    if (pathname === "/") {
      return rewritePreservingCookies(request, "/admin", supabaseResponse);
    }

    if (!pathname.startsWith("/admin") && !isAuthPage) {
      return rewritePreservingCookies(
        request,
        `/admin${pathname}`,
        supabaseResponse
      );
    }

    return supabaseResponse;
  }

  // ── 2. dashboard.kairozi.com: Client / Merchant Dashboard ──
  if (isDashboardSubdomain) {
    if (isPassthroughPath(pathname)) {
      return supabaseResponse;
    }

    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return NextResponse.redirect(new URL("https://admin.kairozi.com/"));
    }

    if (!isAuthenticated && !isAuthPage) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }

    if (isAuthenticated && isAuthPage) {
      const rawRedirect = request.nextUrl.searchParams.get("redirectTo");
      const targetPath =
        rawRedirect &&
        rawRedirect.startsWith("/") &&
        !rawRedirect.startsWith("/login") &&
        !rawRedirect.startsWith("/admin")
          ? rawRedirect
          : "/";
      return NextResponse.redirect(new URL(targetPath, request.url));
    }

    if (pathname === "/") {
      return rewritePreservingCookies(request, "/dashboard", supabaseResponse);
    }

    if (!pathname.startsWith("/dashboard") && !isAuthPage) {
      return rewritePreservingCookies(
        request,
        `/dashboard${pathname}`,
        supabaseResponse
      );
    }

    return supabaseResponse;
  }

  // ── 3. Main domain (kairozi.com) & local/preview fallback ──
  if (pathname.startsWith("/admin")) {
    if (!isAuthenticated) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      url.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(url);
    }
    if (!isAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  if (!isAuthenticated && pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("redirectTo", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthenticated && isAuthPage) {
    const rawRedirect = request.nextUrl.searchParams.get("redirectTo");
    const targetPath =
      rawRedirect &&
      rawRedirect.startsWith("/") &&
      !rawRedirect.startsWith("/login") &&
      !(rawRedirect.startsWith("/admin") && !isAdmin)
        ? rawRedirect
        : isAdmin
        ? "/admin"
        : "/dashboard";

    const url = new URL(targetPath, request.url);
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
