"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { KAIROZI_CREW } from "@/lib/agents/crew";
import { cn } from "@/lib/utils";

export function CrewCarousel() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const total = KAIROZI_CREW.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  React.useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, total]);

  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  const active = KAIROZI_CREW[activeIndex];
  const visible = [
    { agent: KAIROZI_CREW[prevIdx], position: "prev" as const, index: prevIdx },
    { agent: active, position: "active" as const, index: activeIndex },
    { agent: KAIROZI_CREW[nextIdx], position: "next" as const, index: nextIdx },
  ];

  return (
    <section id="crew" className="bg-[#0F172A] py-24 sm:py-32 text-white overflow-hidden">
      <div
        className="mx-auto max-w-[1100px] px-5 sm:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-white/85 mb-5">
            <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Six specialists for your channels · Led by Dan</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
            Six specialists working for your business, every hour of the day.
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Generic AI writes the same flat post for every app. Your Kairozi crew gives each platform its own trained specialist, and Dan keeps them all aligned with your goals.
          </p>
        </div>

        {/* Platform Quick Selector Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {KAIROZI_CREW.map((agent, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={agent.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer border",
                  isSelected
                    ? "bg-[#0071E3] text-white border-[#0071E3] shadow-lg shadow-[#0071E3]/30"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: isSelected ? "#FFFFFF" : agent.accentColor }}
                />
                <span>{agent.name}</span>
                <span className={cn("text-[11px]", isSelected ? "text-white/80" : "text-slate-400")}>
                  {agent.platformShort}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-Card Interactive Showcase */}
        <div className="relative mt-12">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous agent"
            className="absolute left-0 sm:left-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0F172A]/85 text-white backdrop-blur-md transition-all hover:bg-[#0071E3] hover:border-[#0071E3] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next agent"
            className="absolute right-0 sm:right-2 top-[42%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0F172A]/85 text-white backdrop-blur-md transition-all hover:bg-[#0071E3] hover:border-[#0071E3] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 px-6 sm:px-14">
            {visible.map(({ agent, position, index }) => {
              const isActive = position === "active";
              return (
                <div
                  key={`${agent.slug}-${position}`}
                  onClick={() => !isActive && setActiveIndex(index)}
                  className={cn(
                    "transition-all duration-300",
                    isActive
                      ? "scale-100 opacity-100 z-10"
                      : "hidden md:block scale-[0.9] opacity-45 hover:opacity-75 cursor-pointer"
                  )}
                >
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-[24px] border bg-[#162033] transition-all",
                      isActive
                        ? "border-[#0071E3]/60 shadow-[0_30px_90px_rgba(0,113,227,0.3)]"
                        : "border-white/10"
                    )}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <img
                        src={agent.image}
                        alt={`${agent.name}, ${agent.role}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Agent Bio */}
          <div className="mx-auto mt-10 max-w-xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: active.accentColor }}
              />
              <span>{active.platform}</span>
              {active.isLead && (
                <span className="text-[#F5B841]">· Crew Lead</span>
              )}
            </div>

            <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
              {active.name}
              {active.nickname ? (
                <span className="ml-2 text-lg font-normal text-slate-400">
                  (&ldquo;{active.nickname}&rdquo;)
                </span>
              ) : null}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#10B981]">
              {active.role}
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {active.shortDesc}
            </p>
            <p className="mt-2 text-xs italic text-slate-400">
              &ldquo;{active.catchphrase}&rdquo;
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href={`/agents/${active.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0062C4] hover:scale-[1.02]"
              >
                <span>Meet {active.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#pricing"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Put your crew to work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
