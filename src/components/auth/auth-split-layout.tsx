"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles, Sun } from "lucide-react";
import { KairoziLogo } from "@/components/shared/kairozi-logo";
import { APP_DOMAIN, APP_NAME } from "@/lib/constants";

export function AuthSplitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white text-[#0F172A]">
      {/* Left Column: Logo, Form, Legal Footer */}
      <div className="flex min-h-screen flex-col justify-between px-6 py-6 sm:px-10 sm:py-8">
        <div className="flex items-center justify-between">
          <a
            href={APP_DOMAIN}
            className="inline-flex items-center transition-opacity hover:opacity-85"
            aria-label={`${APP_NAME} Home`}
          >
            <KairoziLogo variant="full" size="md" />
          </a>
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-slate-600">
            EN
          </span>
        </div>

        <div className="mx-auto w-full max-w-[380px] py-10">{children}</div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span>{APP_NAME} 2027</span>
          <Link href="/privacy" className="hover:text-[#0F172A] transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>

      {/* Right Column: Clean Crew Workflow Showcase */}
      <div className="hidden lg:flex p-4">
        <div className="relative flex h-full min-h-[640px] w-full flex-col items-center justify-between overflow-hidden rounded-[28px] border border-slate-200/80 bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#EEF4FB] px-6 py-12">
          {/* Subtle decorative dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(0,113,227,0.12) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          {/* Top Copy */}
          <div className="relative z-10 max-w-md text-center pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0071E3]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#0071E3] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              7 Dedicated AI Agents
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#0F172A] leading-tight">
              One crew running all six social channels
            </h2>
            <p className="mt-2.5 text-sm text-slate-500 leading-relaxed">
              Isla, Watti, Lynn, Xander, Tikka, and Fabi handle your daily replies and content while Dan keeps you updated.
            </p>
          </div>

          {/* Main Crew Workflow Illustration */}
          <div className="relative z-10 my-auto w-full max-w-[680px] py-6">
            <img
              src="/auth/kairozi-crew-workflow.png"
              alt="Kairozi AI crew workflow: Isla on Instagram, Watti on WhatsApp, Lynn on LinkedIn, Dan as Team Lead, Xander on X, Tikka on TikTok, and Fabi on Facebook"
              className="w-full h-auto object-contain select-none"
            />
          </div>

          {/* Bottom Status Pill */}
          <div className="relative z-10 pb-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 px-4 py-2 text-xs font-medium text-[#0F172A] shadow-sm backdrop-blur-sm">
              <Sun className="h-3.5 w-3.5 text-[#F5B841]" />
              <span>Dan sends your 7 AM Morning Brief every day</span>
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
