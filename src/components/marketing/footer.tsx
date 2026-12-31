"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { KAIROZI_CREW } from "@/lib/agents/crew";
import { APP_NAME, DASHBOARD_URL } from "@/lib/constants";

export function MarketingFooter() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="bg-black text-white pt-16 pb-12 border-t border-white/10">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        {/* Sintra-inspired Welcome Gift / Morning Brief Early Access Banner */}
        <div className="relative mb-20 rounded-3xl bg-gradient-to-br from-[#0071E3] via-[#2563EB] to-[#0F172A] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,113,227,0.3)] border border-white/15">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative -mt-12 sm:-mt-14 h-24 w-20 sm:h-28 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white/30 bg-[#FEF3C7] shadow-xl">
                <img
                  src="/agents/dan.png"
                  alt="Dan — Kairozi Chief of Staff"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  Want Dan&apos;s sample Morning Brief?
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/80">
                  Drop your email to receive a live preview of how Dan &amp; the crew run 6 channels overnight.
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-3 text-sm font-medium text-emerald-100">
                <Check className="h-4 w-4 text-emerald-300" />
                <span>You&apos;re on the list — check your inbox soon!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex w-full md:w-auto items-center gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-11 w-full md:w-64 rounded-xl border border-white/20 bg-black/25 px-4 text-sm text-white placeholder:text-white/60 focus:border-white/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#0F172A] shadow-sm transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/brand/kairozi-icon.png"
                alt={APP_NAME}
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {APP_NAME}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Your dedicated social media AI crew—one specialist for WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn, led by Dan.
            </p>
            <p className="text-xs text-white/40">
              Turn your conversations into collected revenue.
            </p>
          </div>

          {/* AI Crew */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              AI Crew
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {KAIROZI_CREW.map((agent) => (
                <li key={agent.slug}>
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {agent.name} — {agent.platformShort}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/#automations" className="hover:text-white transition-colors">
                  Automations
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/#integrations" className="hover:text-white transition-colors">
                  6 Social Channels
                </Link>
              </li>
              <li>
                <Link href="/#compare" className="hover:text-white transition-colors">
                  Compare
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <a href={DASHBOARD_URL} className="hover:text-white transition-colors">
                  Log in
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/40">
              Company &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href="mailto:nissiexploits@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider text-white/35">
          <span>COPYRIGHT © 2026 KAIROZI. ALL RIGHTS RESERVED.</span>
          <span>KAIROZI.COM • BUILT FOR SOCIAL-FIRST BUSINESSES</span>
        </div>
      </div>
    </footer>
  );
}
