"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { KairoziLogo } from "@/components/shared/kairozi-logo";
import { APP_DOMAIN, APP_NAME } from "@/lib/constants";

const SHOWCASE_PROMPTS = [
  "Watti, reply to tonight's WhatsApp orders",
  "Isla, draft my weekly Instagram carousel",
  "Dan, show me my 7 AM Morning Brief",
];

export function AuthSplitLayout({ children }: { children: React.ReactNode }) {
  const [promptIndex, setPromptIndex] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % SHOWCASE_PROMPTS.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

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

      {/* Right Column: Framed Showcase Panel */}
      <div className="hidden lg:flex p-4">
        <div className="relative flex h-full min-h-[640px] w-full flex-col justify-end overflow-hidden rounded-[28px] border border-slate-200/70 bg-gradient-to-b from-[#EEF4FB] via-[#F4F8FD] to-[#E6F0FB]">
          {/* Subtle decorative dot pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(rgba(0,113,227,0.16) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Ambient glow behind floating prompt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0071E3]/10 blur-3xl"
          />

          {/* Centered Floating Prompt Card */}
          <div className="relative z-10 mx-auto my-auto w-full max-w-[420px] px-6 pt-16 pb-10">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="min-h-[56px] flex items-start">
                <p
                  key={promptIndex}
                  className="animate-fade-up text-[15px] font-medium leading-relaxed text-[#0F172A]"
                >
                  {SHOWCASE_PROMPTS[promptIndex]}
                  <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-[#0071E3] animate-pulse" />
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {SHOWCASE_PROMPTS.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === promptIndex
                          ? "w-5 bg-[#0071E3]"
                          : "w-1.5 bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0071E3] text-white shadow-sm">
                  <ArrowUp className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Bottom-Anchored Transparent 7-Agent Lineup */}
          <div className="relative z-10 mx-auto w-full max-w-[640px] px-4 -mb-2">
            <img
              src="/agents/crew-group-transparent.png"
              alt="Your Kairozi Crew: Isla, Watti, Lynn, Dan, Xander, Tikka, and Fabi"
              className="w-full h-auto object-contain select-none drop-shadow-[0_14px_30px_rgba(15,23,42,0.16)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
