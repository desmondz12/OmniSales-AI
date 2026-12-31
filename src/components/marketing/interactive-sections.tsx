"use client";

import * as React from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  ShieldCheck,
  Star,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DASHBOARD_URL } from "@/lib/constants";

/* ── 1. Problem / Solution Split (.hero_tired equivalent) ── */
const BEFORE_TASKS = [
  "14 unread WhatsApp DMs asking for prices since last night",
  "Haven't posted on Instagram in 5 days — algorithm tanked",
  "Facebook ad comments piling up with zero replies",
  "Missed a viral TikTok sound while stuck in meetings",
  "X mentions and LinkedIn DMs left sitting in drafts",
];

const AFTER_TASKS = [
  { agent: "Watti", color: "#25D366", text: "Answered 14 WhatsApp buyers & sent 4 checkout links" },
  { agent: "Isla", color: "#A855F7", text: "Scheduled 4 Instagram carousels & replied to 19 DMs" },
  { agent: "Fabi", color: "#1877F2", text: "Replied to 12 Facebook ad comments & hid spam" },
  { agent: "Tikka", color: "#7C3AED", text: "Queued 3 trending TikTok scripts with 3-second hooks" },
  { agent: "Dan", color: "#D97706", text: "Delivered your 7:00 AM Morning Brief across all 6 channels" },
];

export function ProblemSolutionSection() {
  const [mode, setMode] = React.useState<"with" | "without">("with");

  return (
    <section className="bg-[#E9EEF3] py-20 sm:py-28 text-[#0F172A]">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#0F172A]">
              Aren&apos;t you tired of juggling 6 social apps in your head?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every platform has its own rhythm, formats, and inbox. Kairozi gives each channel a dedicated AI agent who already knows the platform—and Dan reports everything back to you in one place.
            </p>
            <div className="inline-flex rounded-full bg-white p-1 border border-slate-200/80 shadow-xs">
              <button
                type="button"
                onClick={() => setMode("without")}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                  mode === "without"
                    ? "bg-[#0F172A] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                )}
              >
                Doing it solo
              </button>
              <button
                type="button"
                onClick={() => setMode("with")}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                  mode === "with"
                    ? "bg-[#0071E3] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                )}
              >
                With Dan &amp; Kairozi
              </button>
            </div>
          </div>

          {/* Right Task-Flow Card Stack */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {mode === "with" ? "Handled overnight by your crew" : "Your 8:00 AM mental load"}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    mode === "with"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700"
                  )}
                >
                  {mode === "with" ? "5 / 5 Done" : "5 Overdue"}
                </span>
              </div>

              <div className="space-y-2.5">
                {mode === "without"
                  ? BEFORE_TASKS.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3.5 text-sm text-slate-700"
                      >
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{item}</span>
                      </div>
                    ))
                  : AFTER_TASKS.map((item) => (
                      <div
                        key={item.agent}
                        className="flex items-start gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/40 px-4 py-3.5 text-sm text-[#0F172A]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <div className="min-w-0">
                          <span
                            className="mr-1.5 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white align-middle"
                            style={{ backgroundColor: item.color }}
                          >
                            {item.agent}
                          </span>
                          <span className="align-middle">{item.text}</span>
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Interactive 4-Step Setup with Live Phone Mockup ── */
const STEPS = [
  {
    num: "1",
    title: "Share how your business works",
    body: "Add your brand voice, products, offers, and goals once. Dan distributes that shared memory to all 6 social media agents so you never repeat yourself.",
    screenBadge: "Step 1 • Brand Memory",
    screenTitle: "Your Brand Brain",
    screenItems: [
      "Tone: Warm, sharp, conversion-focused",
      "Products & pricing catalog synced",
      "Shared automatically with all 6 agents",
    ],
    agentImage: "/agents/dan.png",
    agentLabel: "Dan syncing brand context...",
  },
  {
    num: "2",
    title: "Connect your 6 social accounts in 1 click",
    body: "Link WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn using official login buttons—zero webhooks or developer config required.",
    screenBadge: "Step 2 • Connect Accounts",
    screenTitle: "6 Channels Linked",
    screenItems: [
      "WhatsApp Business — Watti active",
      "Instagram & Facebook — Isla & Fabi active",
      "TikTok, X & LinkedIn — Tikka, Xan & Lynn active",
    ],
    agentImage: "/agents/isla.png",
    agentLabel: "Isla connected to Instagram",
  },
  {
    num: "3",
    title: "Set approval rules per platform",
    body: "Let Watti answer WhatsApp FAQs instantly on autopilot while keeping Lynn's LinkedIn posts or Xander's replies in 1-tap approval mode.",
    screenBadge: "Step 3 • Guardrails",
    screenTitle: "Autopilot & Approvals",
    screenItems: [
      "WhatsApp FAQs: Auto-reply 24/7",
      "Instagram & TikTok posts: 1-tap approve",
      "VIP buyer detected: Alert founder immediately",
    ],
    agentImage: "/agents/watti.png",
    agentLabel: "Watti following your sales rules",
  },
  {
    num: "4",
    title: "Wake up to Dan's 7 AM Morning Brief",
    body: "Every morning Dan checks how all 6 agents performed overnight and sends one clean summary with leads, published posts, and actions waiting.",
    screenBadge: "Step 4 • 7:00 AM Brief",
    screenTitle: "Good Morning! Crew Summary",
    screenItems: [
      "4 WhatsApp orders closed overnight (Watti)",
      "2.4K saves on IG carousel (Isla)",
      "2 B2B discovery calls booked (Lynn)",
    ],
    agentImage: "/agents/dan.png",
    agentLabel: "Dan • Morning Brief ready",
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = React.useState(0);
  const current = STEPS[activeStep];

  return (
    <section id="how-it-works" className="bg-black py-24 sm:py-32 text-white">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            From setup to value in minutes
          </h2>
          <p className="mt-4 text-base text-white/60">
            No complex prompt engineering. Connect your social accounts and let Dan onboard your crew.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left iPhone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[300px] sm:w-[320px] rounded-[42px] border-[6px] border-white/15 bg-[#0F172A] p-4 shadow-[0_30px_100px_rgba(0,113,227,0.28)]">
              <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-black/80" />
              <div className="rounded-[28px] bg-white p-4 text-[#0F172A] min-h-[400px] flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#0071E3]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0071E3]">
                    {current.screenBadge}
                  </span>
                  <h4 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                    {current.screenTitle}
                  </h4>

                  <div className="mt-4 space-y-2.5">
                    {current.screenItems.map((line) => (
                      <div
                        key={line}
                        className="flex items-start gap-2 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-3 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#0F172A] p-3 text-white">
                  <img
                    src={current.agentImage}
                    alt={current.agentLabel}
                    className="h-10 w-10 rounded-xl object-cover object-top bg-white"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">
                      {current.agentLabel}
                    </p>
                    <p className="text-[10px] text-emerald-400">Live • Kairozi OS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4-Step Accordion */}
          <div className="lg:col-span-7 divide-y divide-white/10">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "w-full text-left py-6 transition-opacity cursor-pointer",
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                        isActive
                          ? "bg-[#0071E3] text-white"
                          : "bg-white/10 text-white/70"
                      )}
                    >
                      {step.num}
                    </span>
                    <h3
                      className={cn(
                        "font-display font-semibold transition-all",
                        isActive ? "text-xl sm:text-2xl text-white" : "text-lg text-white/80"
                      )}
                    >
                      {step.title}
                    </h3>
                  </div>
                  {isActive && (
                    <p className="mt-3 pl-[52px] text-sm sm:text-base text-white/65 leading-relaxed">
                      {step.body}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Pricing Teaser (3 Selectable Radio Cards) ── */
const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    subtitle: "For flexible monthly growth",
    oldPrice: "$79",
    price: "$39",
    period: "/mo",
    total: "Billed $39 monthly",
    badge: "Save 50%",
    popular: false,
  },
  {
    id: "yearly",
    name: "Yearly",
    subtitle: "All 7 agents + Dan's Morning Brief",
    oldPrice: "$79",
    price: "$19",
    period: "/mo",
    total: "Billed $228 yearly",
    badge: "Save 75%",
    popular: true,
  },
  {
    id: "quarterly",
    name: "Quarterly",
    subtitle: "For hitting your quarter goals",
    oldPrice: "$79",
    price: "$29",
    period: "/mo",
    total: "Billed $87 every 3 months",
    badge: "Save 63%",
    popular: false,
  },
] as const;

export function PricingSection() {
  const [selected, setSelected] = React.useState<string>("yearly");

  return (
    <section id="pricing" className="bg-black py-24 sm:py-32 text-white">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Hire your entire social crew today
          </h2>
          <p className="mt-3 text-base text-white/60">
            One plan includes Dan + all 6 social media agents (WhatsApp, Instagram, Facebook, TikTok, X &amp; LinkedIn).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {PLANS.map((plan) => {
            const isSelected = selected === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelected(plan.id)}
                className={cn(
                  "relative flex flex-col justify-between rounded-[24px] p-6 text-left transition-all cursor-pointer border",
                  isSelected
                    ? "border-[#0071E3] bg-gradient-to-b from-[#0071E3]/25 via-[#181C24] to-[#141416] shadow-[0_0_40px_rgba(0,113,227,0.28)] scale-[1.02]"
                    : "border-white/10 bg-[#1A1A1D] hover:border-white/25"
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#0071E3] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-white">
                      {plan.name}
                    </span>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border-2",
                        isSelected
                          ? "border-[#0071E3] bg-[#0071E3]"
                          : "border-white/30"
                      )}
                    >
                      {isSelected && <Check className="h-3 w-3 text-white" />}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/55">{plan.subtitle}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-sm text-white/35 line-through">
                      {plan.oldPrice}
                    </span>
                    <span className="font-display text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-white/55">{plan.period}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-white/50">{plan.total}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-bold text-rose-300">
                    {plan.badge}
                  </span>
                  <span className="text-[11px] text-white/50">All 7 AI agents</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <a
            href={DASHBOARD_URL}
            className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] px-10 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(0,113,227,0.4)] transition-transform hover:scale-[1.03]"
          >
            Get Kairozi — Start with {PLANS.find((p) => p.id === selected)?.name}
          </a>
          <div className="inline-flex items-center gap-1.5 text-xs text-white/55">
            <ShieldCheck className="h-4 w-4 text-[#0071E3]" />
            <span>14-day money-back guarantee • Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Testimonials Masonry ── */
const TESTIMONIALS = [
  {
    title: "Dan's 7 AM brief replaced 3 status meetings",
    quote:
      "I wake up, read Dan's 60-second summary over coffee, tap approve on Isla's Instagram posts, and see the WhatsApp orders Watti closed while I slept.",
    name: "Nadine M.",
    role: "E-Commerce Founder",
    initials: "NM",
    color: "#0071E3",
  },
  {
    title: "Watti paid for our whole year in week one",
    quote:
      "We used to lose WhatsApp buyers because nobody replied after 7 PM. Watti responds in seconds, answers pricing questions, and follows up politely.",
    name: "Boris K.",
    role: "Retail Distribution",
    initials: "BK",
    color: "#10B981",
  },
  {
    title: "Finally an AI that understands each platform",
    quote:
      "Generic AI tools write the exact same robotic post everywhere. Having Tikka for TikTok hooks and Lynn for LinkedIn actually feels like a real agency.",
    name: "Clara D.",
    role: "Agency Owner",
    initials: "CD",
    color: "#A855F7",
  },
  {
    title: "Facebook ad comments actually convert now",
    quote:
      "Fabi jumps into every 'How much?' comment on our boosted posts within seconds and moves people straight into Messenger checkout.",
    name: "Samuel T.",
    role: "Fashion Brand",
    initials: "ST",
    color: "#1877F2",
  },
  {
    title: "Xander keeps our X account sharp daily",
    quote:
      "I drop two rough voice notes and Xan turns them into punchy threads that sound exactly like me—not corporate fluff.",
    name: "David R.",
    role: "SaaS Founder",
    initials: "DR",
    color: "#EA580C",
  },
  {
    title: "One brand voice across all 6 channels",
    quote:
      "We updated our holiday promo once with Dan and every single agent adjusted their posts and DMs automatically.",
    name: "Amira B.",
    role: "Beauty & Skincare",
    initials: "AB",
    color: "#0D9488",
  },
];

export function TestimonialsSection() {
  const [expanded, setExpanded] = React.useState(false);
  const shown = expanded ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <section className="bg-black py-24 sm:py-28 text-white">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Social media employees of the month, every month.
          </h2>
          <p className="mt-3 text-base text-white/60">
            Founders, creators, and teams running 6 channels without burning out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {shown.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-[22px] border border-white/10 bg-[#121214] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-white">
                    {t.title}
                  </h3>
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div className="mt-2.5 flex gap-0.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-white/65 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-white/40">
                {t.name} • {t.role}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white/85 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#0071E3]" />
            <span>{expanded ? "Show fewer stories" : "View more stories (+)"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── 5. FAQ Accordion ── */
const FAQS = [
  {
    q: "How is Kairozi different from Sintra or ChatGPT?",
    a: "Instead of trying to be a general-purpose assistant for HR, accounting, and everything else, Kairozi goes 100% deep on social media. You get a dedicated specialist agent for each of your 6 platforms (WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn) plus Dan, who supervises them and sends your daily Morning Brief.",
  },
  {
    q: "Who is Dan and what does the Morning Brief include?",
    a: "Dan is your AI Chief of Staff. Every morning he checks how Watti, Isla, Fabi, Tikka, Xander, and Lynn performed overnight and delivers one concise brief: DMs answered, leads captured, posts published, trends spotted, and anything waiting for your approval.",
  },
  {
    q: "Can I talk directly with each agent?",
    a: "Yes! You can chat 1-on-1 with Watti about WhatsApp leads, ask Isla for new Instagram carousels, brainstorm TikTok hooks with Tikka, or just give one instruction to Dan and let him coordinate the whole crew.",
  },
  {
    q: "Do the agents post automatically or can I approve first?",
    a: "You have full control per channel. Turn on 24/7 autopilot for instant DM replies while keeping posts and public comments in 1-tap approval mode—or automate everything once you trust their voice.",
  },
  {
    q: "Which social media platforms are supported?",
    a: "Kairozi launches with 6 core social platforms: WhatsApp (Watti), Instagram (Isla), Facebook (Fabi), TikTok (Tikka), X / Twitter (Xander), and LinkedIn (Lynn).",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Yes—every Kairozi plan comes with a 14-day money-back guarantee so you can test Dan and the entire crew risk-free.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="bg-black py-24 sm:py-32 text-white">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
              Kairozi Crew FAQs.
              <br />
              <span className="text-white/50">Let&apos;s clear things up.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
              Everything you need to know about hiring Dan and your 6 dedicated social media AI agents.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-white/50 transition-transform duration-200",
                        isOpen && "rotate-180 text-white"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm sm:text-base text-white/60 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
