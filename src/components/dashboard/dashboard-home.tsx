"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Link2,
  MessageSquare,
  Paperclip,
  Sparkles,
  Sun,
  Users,
  Video,
  X,
} from "lucide-react";
import {
  KAIROZI_CREW,
  PLATFORM_AGENTS,
  type AgentSlug,
} from "@/lib/agents/crew";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS: Array<{
  label: string;
  agent: AgentSlug;
  prompt: string;
}> = [
  {
    label: "Morning Brief",
    agent: "dan",
    prompt: "Dan, give me a quick summary of what my crew should focus on today.",
  },
  {
    label: "Reply to WhatsApp buyer",
    agent: "watti",
    prompt:
      "Watti, draft a warm WhatsApp reply for a customer asking price and Douala delivery.",
  },
  {
    label: "Plan Instagram carousel",
    agent: "isla",
    prompt:
      "Isla, plan a 5-slide Instagram carousel highlighting our top-selling offer this week.",
  },
  {
    label: "Write TikTok hook",
    agent: "tikka",
    prompt:
      "Tikka, give me 3 scroll-stopping TikTok hooks for a 20-second product demo.",
  },
  {
    label: "Draft LinkedIn post",
    agent: "lynn",
    prompt:
      "Lynn, write a short LinkedIn post sharing a win from one of our customers.",
  },
  {
    label: "Facebook promo post",
    agent: "fabi",
    prompt:
      "Fabi, write an engaging Facebook Page promo post with a clear call to message us.",
  },
  {
    label: "Write X thread",
    agent: "xander",
    prompt:
      "Xander, outline a punchy 4-post X thread about why customers pick our business.",
  },
];

const ONBOARDING_SLIDES = [
  {
    id: "dan",
    eyebrow: "Chief of Staff",
    title: "Meet Dan, your Chief of Staff",
    description:
      "Dan checks on all six specialists overnight and delivers one crisp 2-minute Morning Brief at 7 AM every day.",
    bullets: [
      "Summarizes overnight replies and warm leads",
      "Highlights posts ready for your one-tap approval",
      "Broadcasts new offers to all six agents at once",
    ],
    ctaLabel: "Meet all 7 agents",
    ctaHref: "/dashboard/crew",
    image: "/agents/dan.png",
    accentBg: "bg-[#FEF3C7]",
  },
  {
    id: "memory",
    eyebrow: "Business Memory",
    title: "Teach Dan your Business Memory once",
    description:
      "Share your products, XAF prices, and natural English or French tone once. Every agent automatically uses it.",
    bullets: [
      "Consistent brand voice across all six platforms",
      "Accurate pricing, stock, and delivery details",
      "Zero repetitive prompting every week",
    ],
    ctaLabel: "Open Business Memory",
    ctaHref: "/dashboard/memory",
    image: "/agents/watti.png",
    accentBg: "bg-[#DCFCE7]",
  },
  {
    id: "connect",
    eyebrow: "Connect Accounts",
    title: "Connect your 6 social accounts in one click",
    description:
      "Link WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn with official logins and zero webhook setup.",
    bullets: [
      "Live OAuth connections built for business owners",
      "Each specialist manages its dedicated platform",
      "Pause or switch to approval mode anytime",
    ],
    ctaLabel: "Go to Connect Accounts",
    ctaHref: "/dashboard/connect",
    image: "/agents/isla.png",
    accentBg: "bg-[#EDE9FE]",
  },
];

export function DashboardHome({ businessName }: { businessName: string }) {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("agent");

  const [selectedSlug, setSelectedSlug] = React.useState<AgentSlug>(() => {
    const valid = KAIROZI_CREW.some((a) => a.slug === initialSlug);
    return valid ? (initialSlug as AgentSlug) : "dan";
  });

  React.useEffect(() => {
    if (initialSlug && KAIROZI_CREW.some((a) => a.slug === initialSlug)) {
      setSelectedSlug(initialSlug as AgentSlug);
    }
  }, [initialSlug]);

  const [planOpen, setPlanOpen] = React.useState(false);
  const [agentPickerOpen, setAgentPickerOpen] = React.useState(false);
  const [prompt, setPrompt] = React.useState("");
  const [lastMessage, setLastMessage] = React.useState<{
    agentSlug: AgentSlug;
    userText: string;
  } | null>(null);

  const [slideIndex, setSlideIndex] = React.useState(0);
  const [bannerHidden, setBannerHidden] = React.useState(false);
  const [showUndoToast, setShowUndoToast] = React.useState(false);
  const undoTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const chipsRef = React.useRef<HTMLDivElement>(null);

  const activeAgent =
    KAIROZI_CREW.find((a) => a.slug === selectedSlug) || KAIROZI_CREW[0];

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = prompt.trim();
    if (!cleaned) return;
    setLastMessage({
      agentSlug: activeAgent.slug,
      userText: cleaned,
    });
    setPrompt("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickAction = (agent: AgentSlug, actionPrompt: string) => {
    setSelectedSlug(agent);
    setPrompt(actionPrompt);
  };

  const scrollChips = (dir: "left" | "right") => {
    const el = chipsRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -240 : 240, behavior: "smooth" });
  };

  const handleHideBanner = () => {
    setBannerHidden(true);
    setShowUndoToast(true);
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => setShowUndoToast(false), 5000);
  };

  const handleUndoHide = () => {
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setBannerHidden(false);
    setShowUndoToast(false);
  };

  React.useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  const currentSlide = ONBOARDING_SLIDES[slideIndex];
  const repliedAgent = lastMessage
    ? KAIROZI_CREW.find((a) => a.slug === lastMessage.agentSlug) || activeAgent
    : null;

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-8 pb-16 pt-4 sm:pt-6">
      {/* Top-Right Status Bar */}
      <div className="relative flex items-center justify-end mb-6 sm:mb-8">
        <button
          type="button"
          onClick={() => setPlanOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs transition-colors hover:border-[#0071E3]/40 cursor-pointer"
        >
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span>7/7 Agents Ready</span>
        </button>

        {planOpen && (
          <div className="absolute right-0 top-10 z-30 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0F172A]">
                Workspace Plan
              </span>
              <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-bold text-[#047857]">
                Early Access
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              All 7 Kairozi AI agents are unlocked in your workspace shell.
            </p>
            <div className="mt-3 space-y-1.5 rounded-xl bg-[#F8FAFC] p-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Yearly Plan</span>
                <span className="font-semibold text-[#0F172A]">12,000 XAF/mo</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Quarterly Plan</span>
                <span className="font-semibold text-[#0F172A]">18,000 XAF/mo</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Monthly Plan</span>
                <span className="font-semibold text-[#0F172A]">24,000 XAF/mo</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlanOpen(false)}
              className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-full bg-[#0071E3] text-xs font-semibold text-white hover:bg-[#0062C4] cursor-pointer"
            >
              Billing opens in Milestone 3D
            </button>
          </div>
        )}
      </div>

      {/* Greeting Headline */}
      <div className="text-center">
        <h1 className="font-display text-2xl sm:text-[34px] font-semibold tracking-tight text-[#0F172A]">
          Happy to see you here, {businessName}!
        </h1>
      </div>

      {/* Circular Kairozi Crew Avatar Row */}
      <div className="mt-7 flex items-start justify-start sm:justify-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 px-1">
        {KAIROZI_CREW.map((agent) => {
          const isSelected = agent.slug === selectedSlug;
          const ringColor = agent.isLead ? "ring-[#F5B841]" : "ring-[#0071E3]";
          return (
            <button
              key={agent.slug}
              type="button"
              onClick={() => setSelectedSlug(agent.slug)}
              className="group flex w-[74px] shrink-0 flex-col items-center text-center cursor-pointer"
            >
              <div
                className={cn(
                  "h-14 w-14 overflow-hidden rounded-full border-2 border-white shadow-sm transition-all duration-200",
                  isSelected
                    ? `ring-2 ${ringColor} scale-105 shadow-md`
                    : "hover:scale-105 opacity-85 hover:opacity-100"
                )}
                style={{ backgroundColor: agent.pastelBg }}
              >
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="h-full w-full object-cover object-[center_20%] scale-115"
                />
              </div>
              <span
                className={cn(
                  "mt-2 text-xs font-semibold transition-colors",
                  isSelected ? "text-[#0F172A]" : "text-slate-600"
                )}
              >
                {agent.name}
              </span>
              <span className="text-[11px] leading-tight text-slate-400">
                {agent.platformShort}
              </span>
            </button>
          );
        })}

        <Link
          href="/dashboard/crew"
          className="flex w-[74px] shrink-0 flex-col items-center text-center group"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-2xs transition-colors group-hover:border-[#0071E3]/40 group-hover:text-[#0071E3]">
            <ArrowRight className="h-5 w-5" />
          </span>
          <span className="mt-2 text-xs font-semibold text-slate-600 group-hover:text-[#0F172A]">
            View all
          </span>
          <span className="text-[11px] text-slate-400">7 agents</span>
        </Link>
      </div>

      {/* Primary Message Composer Card */}
      <div className="mx-auto mt-6 max-w-[720px]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_6px_28px_rgba(15,23,42,0.05)] transition-colors focus-within:border-[#0071E3]/50"
        >
          <div className="mb-2 flex items-center justify-between">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                activeAgent.isLead
                  ? "bg-[#FEF3C7] text-[#B45309]"
                  : "bg-[#EEF4FB] text-[#0071E3]"
              )}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: activeAgent.accentColor }}
              />
              Talking to {activeAgent.name} · {activeAgent.platformShort}
            </span>
          </div>

          <textarea
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message ${activeAgent.name}...`}
            className="w-full resize-none bg-transparent text-sm sm:text-[15px] text-[#0F172A] placeholder:text-slate-400 outline-none leading-relaxed"
          />

          <div className="mt-2 flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <div className="relative flex items-center gap-1.5">
              <button
                type="button"
                title="Attachments coming in Milestone 3C"
                aria-label="Attach file"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setAgentPickerOpen((v) => !v)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <span>{activeAgent.name}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {agentPickerOpen && (
                <div className="absolute bottom-10 left-0 z-30 w-56 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                  {KAIROZI_CREW.map((agent) => (
                    <button
                      key={agent.slug}
                      type="button"
                      onClick={() => {
                        setSelectedSlug(agent.slug);
                        setAgentPickerOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition-colors cursor-pointer",
                        agent.slug === selectedSlug
                          ? "bg-[#EEF4FB] text-[#0071E3] font-semibold"
                          : "text-slate-700 hover:bg-[#F8FAFC]"
                      )}
                    >
                      <img
                        src={agent.image}
                        alt={agent.name}
                        className="h-6 w-6 rounded-full object-cover object-top"
                      />
                      <span className="flex-1 truncate">{agent.name}</span>
                      <span className="text-[10px] text-slate-400">
                        {agent.platformShort}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-slate-200/80 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                <Sparkles className="h-3 w-3 text-[#0071E3]" />
                Smart
              </span>
              <button
                type="submit"
                disabled={!prompt.trim()}
                aria-label="Send message"
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer",
                  prompt.trim()
                    ? "bg-[#0071E3] text-white hover:bg-[#0062C4]"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                )}
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>

        {/* Interactive Starter Reply Card */}
        {lastMessage && repliedAgent && (
          <div className="mt-4 rounded-2xl border border-[#0071E3]/20 bg-white p-4 shadow-sm animate-fade-up">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-3 flex-1 min-w-0">
                <div className="rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-0.5">
                    You
                  </span>
                  {lastMessage.userText}
                </div>
                <div className="flex items-start gap-3">
                  <img
                    src={repliedAgent.image}
                    alt={repliedAgent.name}
                    className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#0F172A]">
                      {repliedAgent.name}{" "}
                      <span className="font-normal text-slate-400">
                        · {repliedAgent.role}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Got it! I have saved your prompt preview for{" "}
                      <strong className="font-semibold text-[#0F172A]">
                        {repliedAgent.platform}
                      </strong>
                      . Live Gemini chat and Business Memory replies are being
                      wired next in Milestone 3C so I can answer using your real
                      products and XAF prices.
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/10 px-2.5 py-1 text-[11px] font-semibold text-[#047857]">
                      <MessageSquare className="h-3 w-3" />
                      {repliedAgent.chatExample.actionBadge}
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLastMessage(null)}
                className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-xs font-medium text-slate-400 hover:bg-[#F8FAFC] hover:text-slate-700 cursor-pointer shrink-0"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Horizontal Quick-Action Chips Row */}
      <div className="relative mx-auto mt-4 flex max-w-[780px] items-center gap-2">
        <button
          type="button"
          onClick={() => scrollChips("left")}
          aria-label="Scroll quick actions left"
          className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-2xs hover:text-[#0F172A] cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div
          ref={chipsRef}
          className="flex flex-1 items-center gap-2 overflow-x-auto no-scrollbar py-1"
        >
          {QUICK_ACTIONS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => handleQuickAction(chip.agent, chip.prompt)}
              className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-[#0071E3]/40 hover:bg-[#EEF4FB] hover:text-[#0071E3] cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollChips("right")}
          aria-label="Scroll quick actions right"
          className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-2xs hover:text-[#0F172A] cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Dismissible Onboarding / Brief Carousel */}
      {!bannerHidden && (
        <section className="mx-auto mt-9 max-w-[780px]">
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-500">
              Quick start guide
            </span>
            <button
              type="button"
              onClick={handleHideBanner}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-[#0F172A] cursor-pointer"
            >
              Hide
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
            <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-6">
              <div className="flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3]">
                  <Sun className="h-3 w-3" />
                  {currentSlide.eyebrow}
                </span>
                <h2 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#0F172A]">
                  {currentSlide.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
                  {currentSlide.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {currentSlide.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={currentSlide.ctaHref}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0F172A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
                  >
                    {currentSlide.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((i) => (i + 1) % ONBOARDING_SLIDES.length)
                    }
                    className="text-xs font-semibold text-[#0071E3] hover:underline cursor-pointer"
                  >
                    Next tip
                  </button>
                </div>
              </div>

              <div
                className={cn(
                  "mx-auto sm:mx-0 flex h-40 w-full sm:h-44 sm:w-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70",
                  currentSlide.accentBg
                )}
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
            </div>

            {/* Carousel Controls & Dots */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
              <div className="flex items-center gap-1.5">
                {ONBOARDING_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Slide ${idx + 1}: ${slide.title}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                      idx === slideIndex
                        ? "w-6 bg-[#0F172A]"
                        : "w-1.5 bg-slate-200 hover:bg-slate-300"
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex(
                      (i) =>
                        (i - 1 + ONBOARDING_SLIDES.length) %
                        ONBOARDING_SLIDES.length
                    )
                  }
                  aria-label="Previous slide"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((i) => (i + 1) % ONBOARDING_SLIDES.length)
                  }
                  aria-label="Next slide"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Below-the-Fold Operations Grid */}
      <section className="mx-auto mt-10 grid max-w-[920px] grid-cols-1 gap-5 md:grid-cols-2">
        {/* Next Best Actions */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Next best actions
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              3 steps
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {[
              {
                title: "Add your Business Memory",
                desc: "Products, XAF prices, and brand tone for all 7 agents.",
                href: "/dashboard/memory",
                icon: BookOpen,
              },
              {
                title: "Connect your 6 social accounts",
                desc: "Link WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn.",
                href: "/dashboard/connect",
                icon: Link2,
              },
              {
                title: "Review approvals & 7 AM Brief",
                desc: "Approve drafts in one tap before anything goes live.",
                href: "/dashboard/approvals",
                icon: Video,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3 transition-colors hover:border-[#0071E3]/30 hover:bg-[#EEF4FB]/50"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0071E3] shadow-2xs">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0071E3]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0071E3]" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Your 6 Channels & Dan's Brief */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-[#0F172A]">
              Your 6 channels
            </h2>
            <Link
              href="/dashboard/crew"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <Users className="h-3.5 w-3.5" />
              Crew
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {PLATFORM_AGENTS.map((agent) => (
              <div
                key={agent.slug}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#0F172A]">
                      {agent.platform}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      Managed by {agent.name}
                    </p>
                  </div>
                </div>
                <Link
                  href="/dashboard/connect"
                  className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-[#0F172A] transition-colors hover:border-[#0071E3] hover:text-[#0071E3]"
                >
                  Connect
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom-Center Undo Toast */}
      {showUndoToast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-4 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-medium text-white shadow-xl">
          <span>Card hidden</span>
          <button
            type="button"
            onClick={handleUndoHide}
            className="font-semibold text-[#60A5FA] hover:underline cursor-pointer"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
