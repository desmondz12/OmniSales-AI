"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { KairoziLogo } from "@/components/shared/kairozi-logo";
import { KAIROZI_CREW } from "@/lib/agents/crew";
import { DASHBOARD_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MarketingNavbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [crewOpen, setCrewOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileCrewOpen, setMobileCrewOpen] = React.useState(false);
  const lastScrollY = React.useRef(0);
  const closeTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 120 && y > lastScrollY.current + 6 && !crewOpen && !mobileOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current - 4 || y <= 40) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [crewOpen, mobileOpen]);

  const handleOpenCrew = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setCrewOpen(true);
  };

  const handleCloseCrew = () => {
    closeTimeout.current = setTimeout(() => setCrewOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[72px] transition-all duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
        scrolled || mobileOpen
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_16px_rgba(15,23,42,0.06)]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center transition-opacity hover:opacity-85"
          aria-label="Kairozi Home"
        >
          <KairoziLogo variant="full" size="md" />
        </Link>

        {/* Center Nav (Desktop) */}
        <nav className="hidden md:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={handleOpenCrew}
            onMouseLeave={handleCloseCrew}
          >
            <button
              type="button"
              onClick={() => setCrewOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors cursor-pointer"
            >
              <span>Your Crew</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-500 transition-transform duration-200",
                  crewOpen && "rotate-180"
                )}
              />
            </button>

            {crewOpen && (
              <div
                onMouseEnter={handleOpenCrew}
                onMouseLeave={handleCloseCrew}
                className="absolute left-1/2 top-full mt-2 w-[560px] -translate-x-1/2 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.14)]"
              >
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Your 7 Dedicated Kairozi Agents
                  </span>
                  <Link
                    href="/#crew"
                    onClick={() => setCrewOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                  >
                    Meet all 7
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {KAIROZI_CREW.map((agent) => (
                    <Link
                      key={agent.slug}
                      href={`/agents/${agent.slug}`}
                      onClick={() => setCrewOpen(false)}
                      className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-[#F8FAFC]"
                    >
                      <div
                        className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-black/5"
                        style={{ backgroundColor: agent.pastelBg }}
                      >
                        <img
                          src={agent.image}
                          alt={agent.name}
                          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-[#0F172A]">
                            {agent.name}
                          </span>
                          {agent.isLead && (
                            <span className="rounded-full bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-800">
                              Lead
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {agent.platformShort} · {agent.role}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#automations"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors"
          >
            What They Do
          </Link>
          <Link
            href="/#how-it-works"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors"
          >
            How It Works
          </Link>
          <Link
            href="/#pricing"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors"
          >
            FAQ
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={DASHBOARD_URL}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#0F172A]/5 transition-colors"
          >
            Log in
          </a>
          <Link
            href="/#pricing"
            className="btn-shine inline-flex h-10 items-center justify-center rounded-full bg-[#0071E3] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0062C4] hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Kairozi
          </Link>
        </div>

        {/* Mobile Menu Trigger (44x44 Sintra-style rounded-square touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-white/95 text-[#0F172A] shadow-xs transition-colors hover:bg-[#F8FAFC]"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Full-Screen Sintra-Style Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex h-[100dvh] flex-col justify-between bg-white">
          {/* Top Bar */}
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="Kairozi Home"
            >
              <KairoziLogo variant="full" size="md" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0F172A]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Links + Crew Accordion */}
          <div className="flex-1 overflow-y-auto px-5 py-2 divide-y divide-slate-100">
            <div>
              <button
                type="button"
                onClick={() => setMobileCrewOpen((v) => !v)}
                className="flex h-16 w-full items-center justify-between text-left text-base font-semibold text-[#0F172A]"
              >
                <span>Your Crew (7 Agents)</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-slate-400 transition-transform duration-200",
                    mobileCrewOpen && "rotate-180 text-[#0071E3]"
                  )}
                />
              </button>
              {mobileCrewOpen && (
                <div className="grid grid-cols-2 gap-2 pb-4">
                  {KAIROZI_CREW.map((agent) => (
                    <Link
                      key={agent.slug}
                      href={`/agents/${agent.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-2.5"
                    >
                      <img
                        src={agent.image}
                        alt={agent.name}
                        className="h-10 w-10 shrink-0 rounded-xl object-cover object-top"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F172A]">
                          {agent.name}
                        </div>
                        <div className="truncate text-[11px] text-slate-500">
                          {agent.platformShort}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: "What They Do", href: "/#automations" },
              { label: "How It Works", href: "/#how-it-works" },
              { label: "Your 6 Channels", href: "/#integrations" },
              { label: "Compare", href: "/#compare" },
              { label: "Pricing", href: "/#pricing" },
              { label: "FAQ", href: "/#faq" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-15 items-center justify-between text-base font-semibold text-[#0F172A] hover:text-[#0071E3] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-300" />
              </Link>
            ))}
          </div>

          {/* Bottom-Pinned Full-Width 52px Pill CTAs */}
          <div className="shrink-0 border-t border-slate-100 bg-white px-5 py-4 flex flex-col gap-3">
            <a
              href={DASHBOARD_URL}
              className="flex h-[52px] w-full items-center justify-center rounded-full border border-slate-300 text-sm font-semibold text-[#0F172A]"
            >
              Log in
            </a>
            <Link
              href="/#pricing"
              onClick={() => setMobileOpen(false)}
              className="btn-shine flex h-[52px] w-full items-center justify-center rounded-full bg-[#0071E3] text-sm font-semibold text-white shadow-md"
            >
              Put Your Team to Work
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
