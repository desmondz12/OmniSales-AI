"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo");
  const urlError = searchParams.get("error");
  const urlErrorDescription = searchParams.get("error_description");

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(
    urlErrorDescription ||
      (urlError === "account_not_found"
        ? "No Kairozi account found for this Google email. Please sign up first."
        : urlError
          ? "Sign in failed. Please try again."
          : null)
  );
  const isAccountNotFound = urlError === "account_not_found";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      const host = window.location.hostname.toLowerCase();
      const isSubdomain =
        host === "dashboard.kairozi.com" || host === "admin.kairozi.com";
      const safeRedirect =
        redirectTo &&
        redirectTo.startsWith("/") &&
        !redirectTo.startsWith("/login") &&
        !redirectTo.startsWith("/signup")
          ? redirectTo
          : isSubdomain
            ? "/"
            : "/dashboard";

      router.replace(safeRedirect);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not connect to sign in."
      );
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setGoogleLoading(true);

    try {
      // Use short-lived cookies so the callback URL stays clean for strict Supabase Redirect URL matching.
      const secureFlag =
        window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `kairozi_auth_mode=login; Path=/; Max-Age=600; SameSite=Lax${secureFlag}`;
      document.cookie = `kairozi_pending_business_name=; Path=/; Max-Age=0; SameSite=Lax${secureFlag}`;
      if (redirectTo && redirectTo.startsWith("/")) {
        document.cookie = `kairozi_auth_next=${encodeURIComponent(
          redirectTo
        )}; Path=/; Max-Age=600; SameSite=Lax${secureFlag}`;
      } else {
        document.cookie = `kairozi_auth_next=; Path=/; Max-Age=0; SameSite=Lax${secureFlag}`;
      }

      const supabase = createClient();
      const callbackUrl = new URL("/auth/callback", window.location.origin);

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: callbackUrl.toString(),
        },
      });

      if (oauthError) {
        setError(oauthError.message);
        setGoogleLoading(false);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Google sign in is unavailable right now."
      );
      setGoogleLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
          Sign In
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Access your Kairozi AI crew and Morning Brief.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p>{error}</p>
            {isAccountNotFound && (
              <Link
                href="/signup"
                className="inline-block font-semibold text-[#0071E3] hover:underline"
              >
                Create your account now
              </Link>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-3.5 pr-10 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0F172A] text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            "Continue with Email"
          )}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">Or</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading || googleLoading}
        className="inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-[#0F172A] shadow-2xs transition-colors hover:bg-[#F8FAFC] disabled:opacity-60 cursor-pointer"
      >
        {googleLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-slate-500" />
        ) : (
          <GoogleIcon />
        )}
        <span>Continue with Google</span>
      </button>

      <p className="mt-7 text-center text-sm text-slate-500">
        New to Kairozi?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[#0071E3] hover:underline"
        >
          Get Started
        </Link>
      </p>
    </div>
  );
}
