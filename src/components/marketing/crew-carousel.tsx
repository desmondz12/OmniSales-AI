"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { KAIROZI_CREW } from "@/lib/agents/crew";
import { cn } from "@/lib/utils";

export function CrewCarousel() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const touchStartX = React.useRef<number | null>(null);
  const total = KAIROZI_CREW.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const delta = startX - endX;
      if (delta > 40) next();
      else if (delta < -40) prev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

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

  const getSignedOffset = (idx: number) => {
    let diff = (idx - activeIndex + total) % total;
    if (diff > Math.floor(total / 2)) {
      diff -= total;
    }
    return diff;
  };

  const active = KAIROZI_CREW[activeIndex];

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

        {/* Platform Quick Selector Pills (Single-row swipeable strip on mobile) */}
        <div className="mt-8 sm:mt-10 -mx-5 px-5 sm:mx-0 sm:px-0 flex items-center sm:justify-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-1">
          {KAIROZI_CREW.map((agent, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={agent.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer border",
                  isSelected
                    ? "bg-[#0071E3] text-white border-[#0071E3] shadow-lg shadow-[#0071E3]/30"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-300"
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

        {/* Smooth Continuous 3D Sliding Showcase (Swipeable + Neighbor Peeks on Mobile) */}
        <div
          className="relative mt-10 sm:mt-12 touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={prev}
            aria-label="Previous agent"
            className="absolute left-1 sm:left-2 top-[44%] z-40 flex h-10 w-10 sm:h-11 sm:w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/90 text-white backdrop-blur-md transition-all hover:bg-[#0071E3] hover:border-[#0071E3] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next agent"
            className="absolute right-1 sm:right-2 top-[44%] z-40 flex h-10 w-10 sm:h-11 sm:w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/90 text-white backdrop-blur-md transition-all hover:bg-[#0071E3] hover:border-[#0071E3] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="relative mx-auto h-[455px] sm:h-[530px] w-full max-w-[940px]">
            {KAIROZI_CREW.map((agent, idx) => {
              const offset = getSignedOffset(idx);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;
              const isSide = absOffset === 1;

              const translateX =
                offset === 0
                  ? "0%"
                  : offset === -1
                    ? "-106%"
                    : offset === 1
                      ? "106%"
                      : offset < 0
                        ? "-185%"
                        : "185%";

              const scale = isActive ? 1 : isSide ? 0.86 : 0.74;
              const opacity = isActive ? 1 : isSide ? 0.45 : 0;

              return (
                <div
                  key={agent.slug}
                  onClick={() => !isActive && isSide && setActiveIndex(idx)}
                  style={{
                    transform: `translate3d(${translateX}, 0, 0) scale(${scale})`,
                    opacity,
                    zIndex: isActive ? 30 : isSide ? 20 : 10,
                    transition:
                      absOffset <= 2
                        ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms ease"
                        : "none",
                  }}
                  className={cn(
                    "absolute left-1/2 top-0 -ml-[125px] sm:-ml-[145px] w-[250px] sm:w-[290px] will-change-transform",
                    isSide && "cursor-pointer hover:!opacity-75",
                    !isActive && !isSide && "pointer-events-none"
                  )}
                >
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-[26px] border bg-[#162033] transition-shadow duration-500",
                      isActive
                        ? "border-[#0071E3]/60 shadow-[0_30px_90px_rgba(0,113,227,0.32)]"
                        : "border-white/10"
                    )}
                  >
                    <div className="aspect-[9/16] w-full overflow-hidden bg-[#0F172A]">
                      <img
                        src={agent.animatedImage}
                        alt={`${agent.name}, ${agent.role}`}
                        loading={absOffset <= 1 ? "eager" : "lazy"}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Agent Bio with smooth fade-up sync */}
          <div
            key={active.slug}
            className="mx-auto mt-6 sm:mt-8 max-w-xl text-center animate-fade-up"
          >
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

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={`/agents/${active.slug}`}
                className="inline-flex h-12 sm:h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0062C4] hover:scale-[1.02]"
              >
                <span>Meet {active.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#pricing"
                className="inline-flex h-12 sm:h-11 w-full sm:w-auto items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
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
