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
  const lastScrollY = React.useRef(0);
  const closeTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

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
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors cursor-pointer"
            >
              <span>AI Crew</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-slate-500 transition-transform duration-200",
                  crewOpen && "rotate-180"
                )}
              />
            </button>

            {/* Morphing Dropdown Panel */}
            {crewOpen && (
              <div
                onMouseEnter={handleOpenCrew}
                onMouseLeave={handleCloseCrew}
                className="absolute left-1/2 top-full mt-2 w-[560px] -translate-x-1/2 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
              >
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Meet The Kairozi Crew (7 AI Agents)
                  </span>
                  <Link
                    href="/#crew"
                    onClick={() => setCrewOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                  >
                    See all
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {KAIROZI_CREW.map((agent) => (
                    <Link
                      key={agent.slug}
                      href={`/agents/${agent.slug}`}
                      onClick={() => setCrewOpen(false)}
                      className="group flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-[#F0F3F7]"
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
                            <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-800">
                              Lead
                            </span>
                          )}
                        </div>
                        <p className="truncate text-xs text-slate-500">
                          {agent.platformShort} • {agent.role.split("—")[0].trim()}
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
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors"
          >
            Features
          </Link>
          <Link
            href="/#how-it-works"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/#pricing"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors"
          >
            FAQ
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={DASHBOARD_URL}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-[#0F172A] hover:bg-slate-900/5 transition-colors"
          >
            Log in
          </a>
          <Link
            href="/#pricing"
            className="btn-shine inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-b from-[#0F172A] to-[#100C52] px-5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Kairozi
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0F172A] hover:bg-slate-900/5"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-5 pb-6 pt-3 shadow-xl max-h-[82vh] overflow-y-auto">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            The Kairozi Crew
          </p>
          <div className="grid grid-cols-2 gap-2 mb-5">
            {KAIROZI_CREW.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-2"
              >
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="h-9 w-9 rounded-xl object-cover object-top"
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

          <div className="flex flex-col gap-1 border-t border-slate-100 pt-3">
            {[
              { label: "Features", href: "/#automations" },
              { label: "How it works", href: "/#how-it-works" },
              { label: "Pricing", href: "/#pricing" },
              { label: "FAQ", href: "/#faq" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2.5">
            <Link
              href="/#pricing"
              onClick={() => setMobileOpen(false)}
              className="btn-shine flex h-11 items-center justify-center rounded-full bg-[#0F172A] text-sm font-semibold text-white"
            >
              Get Kairozi
            </Link>
            <a
              href={DASHBOARD_URL}
              className="flex h-10 items-center justify-center rounded-full border border-slate-200 text-sm font-medium text-[#0F172A]"
            >
              Log in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
