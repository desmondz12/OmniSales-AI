import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next");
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
    return NextResponse.redirect(errUrl.toString());
  }

  const host = (forwardedHost || new URL(origin).host)
    .split(":")[0]
    .toLowerCase();
  const defaultNext =
    host === "admin.kairozi.com" || host === "dashboard.kairozi.com"
      ? "/"
      : "/dashboard";
  const next =
    nextParam && nextParam.startsWith("/") ? nextParam : defaultNext;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${baseUrl}${next}`);
    }

    const errUrl = new URL("/login", baseUrl);
    errUrl.searchParams.set("error", "auth_exchange_failed");
    errUrl.searchParams.set("error_description", error.message);
    return NextResponse.redirect(errUrl.toString());
  }

  return NextResponse.redirect(`${baseUrl}/login?error=auth_exchange_failed`);
}
