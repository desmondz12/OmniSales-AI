"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, Loader2, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function OnboardingForm({
  email,
  initialBusinessName,
}: {
  email: string;
  initialBusinessName?: string;
}) {
  const router = useRouter();
  const [businessName, setBusinessName] = React.useState(
    initialBusinessName || ""
  );
  const [loading, setLoading] = React.useState(false);
  const [signingOut, setSigningOut] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = businessName.trim();
    if (!cleaned) {
      setError("Please enter your business name to continue.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          business_name: cleaned,
          kairozi_onboarded: true,
        },
      });

      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }

      const host = window.location.hostname.toLowerCase();
      const destination =
        host === "dashboard.kairozi.com" || host === "admin.kairozi.com"
          ? "/"
          : "/dashboard";

      router.replace(destination);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save your business name."
      );
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Redirect regardless.
    }
    router.replace("/login");
    router.refresh();
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#0F172A]">
          Name your business
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          One quick step before your Kairozi AI crew gets to work for{" "}
          <strong className="font-medium text-[#0F172A]">{email}</strong>.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="onboarding-business"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Business name
          </label>
          <input
            id="onboarding-business"
            type="text"
            required
            autoFocus
            autoComplete="organization"
            value={businessName}
            onChange={(e) => {
              setBusinessName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g. Softouch Beauty"
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/15"
          />
        </div>

        <button
          type="submit"
          disabled={loading || signingOut}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0071E3] text-sm font-semibold text-white transition-colors hover:bg-[#0062C4] disabled:opacity-60 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving workspace...
            </>
          ) : (
            <>
              Continue to Dashboard
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={handleSignOut}
          disabled={loading || signingOut}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#0F172A] transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          {signingOut ? "Signing out..." : "Use a different account"}
        </button>
      </div>
    </div>
  );
}
