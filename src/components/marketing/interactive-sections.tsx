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

/* ── 1. Problem / Solution Split ── */
const BEFORE_TASKS = [
  "14 unread WhatsApp messages asking for prices since last night. Half already bought elsewhere.",
  "You went silent on Instagram for 5 days during a busy week and your reach dropped.",
  "Comments on your boosted Facebook post are piling up with zero replies.",
  "Staring at a blank content calendar at 9 PM after a 12-hour day.",
  "Paying $2,000+ a month to an agency that still misses your real voice.",
];

const AFTER_TASKS = [
  { agent: "Watti", color: "#10B981", text: "Answered 14 WhatsApp buyers in under 5 seconds and sent 4 payment links." },
  { agent: "Isla", color: "#0071E3", text: "Kept your Instagram active with 4 posts and replied to 19 DMs overnight." },
  { agent: "Fabi", color: "#0071E3", text: "Turned 12 Facebook ad comments into Messenger conversations and hid spam." },
  { agent: "Tikka", color: "#10B981", text: "Prepared 3 trending TikTok scripts with 3-second hooks for your niche." },
  { agent: "Dan", color: "#F5B841", text: "Sent your 2-minute Morning Brief at 7:00 AM showing what sold and what is next." },
];

export function ProblemSolutionSection() {
  const [mode, setMode] = React.useState<"with" | "without">("with");

  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-28 text-[#0F172A] border-b border-slate-200/70">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-[#0F172A]">
              You started a business to serve customers, not to juggle six apps all day.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Over 80% of buyers expect a reply in under 10 minutes, and one quiet week kills your reach. Your Kairozi crew handles daily posts and instant replies while you focus on running your business.
            </p>
            <div className="inline-flex rounded-full bg-white p-1 border border-slate-200 shadow-xs">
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
                Doing it yourself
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

          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_20px_60px_rgba(15,23,42,0.07)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {mode === "with" ? "Handled overnight for you" : "Your 8:00 AM headache"}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    mode === "with"
                      ? "bg-[#10B981]/10 text-[#047857]"
                      : "bg-slate-100 text-slate-600"
                  )}
                >
                  {mode === "with" ? "5 of 5 Done" : "5 Unfinished"}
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
                        className="flex items-start gap-3 rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.05] px-4 py-3.5 text-sm text-[#0F172A]"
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
    title: "Tell Dan about your business once",
    body: "Share your products, prices, and how you talk to customers. Dan shares that memory with all six specialists so you never repeat yourself.",
    screenBadge: "Step 1 · Your Brand",
    screenTitle: "Your Business Memory",
    screenItems: [
      "Your real tone and phrasing saved",
      "Products, prices, and FAQs loaded",
      "Shared automatically with all 6 agents",
    ],
    agentImage: "/agents/dan.png",
    agentLabel: "Dan syncing your brand...",
  },
  {
    num: "2",
    title: "Connect your 6 accounts in one click",
    body: "Sign in to WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn with official login buttons. Zero technical setup or coding required.",
    screenBadge: "Step 2 · Connect",
    screenTitle: "All 6 Channels Connected",
    screenItems: [
      "WhatsApp Business: Watti active",
      "Instagram & Facebook: Isla & Fabi active",
      "TikTok, X & LinkedIn: Tikka, Xan & Lynn active",
    ],
    agentImage: "/agents/isla.png",
    agentLabel: "Isla connected to Instagram",
  },
  {
    num: "3",
    title: "Approve only what you want",
    body: "Let Watti answer common WhatsApp questions 24/7 while keeping your LinkedIn posts or X replies in one-tap approval mode. You stay in control.",
    screenBadge: "Step 3 · Your Rules",
    screenTitle: "Autopilot & Approvals",
    screenItems: [
      "WhatsApp FAQs: Instant auto-reply",
      "Posts & carousels: 1-tap approval",
      "VIP buyer inquiry: Instant alert to you",
    ],
    agentImage: "/agents/watti.png",
    agentLabel: "Watti following your rules",
  },
  {
    num: "4",
    title: "Wake up to Dan's 7 AM Morning Brief",
    body: "Stop opening six different apps to check what happened. Dan sends one 2-minute summary every morning showing leads, replies, and posts ready for you.",
    screenBadge: "Step 4 · 7:00 AM Brief",
    screenTitle: "Good Morning! Your Brief",
    screenItems: [
      "4 WhatsApp orders closed overnight (Watti)",
      "2.4K saves on your IG carousel (Isla)",
      "2 B2B calls booked on LinkedIn (Lynn)",
    ],
    agentImage: "/agents/dan.png",
    agentLabel: "Dan · Morning Brief ready",
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = React.useState(0);
  const current = STEPS[activeStep];

  return (
    <section id="how-it-works" className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Go live in 10 minutes. Approve only what you want.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            No prompt engineering and no bloated dashboards. Connect your accounts and let Dan onboard your team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[300px] sm:w-[320px] rounded-[42px] border-[6px] border-white/15 bg-[#162033] p-4 shadow-[0_30px_100px_rgba(0,113,227,0.28)]">
              <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-[#0F172A]" />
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
                    <p className="text-[10px] text-[#10B981]">Active · Kairozi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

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
                          : "bg-white/10 text-slate-300"
                      )}
                    >
                      {step.num}
                    </span>
                    <h3
                      className={cn(
                        "font-display font-semibold transition-all",
                        isActive ? "text-xl sm:text-2xl text-white" : "text-lg text-slate-200"
                      )}
                    >
                      {step.title}
                    </h3>
                  </div>
                  {isActive && (
                    <p className="mt-3 pl-[52px] text-sm sm:text-base text-slate-300 leading-relaxed">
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

/* ── 3. Pricing Teaser ── */
const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    subtitle: "Flexible month-to-month plan",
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
    subtitle: "All 6 specialists + Dan's Morning Brief",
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
    subtitle: "Great for a 90-day growth push",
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
    <section id="pricing" className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            Your entire 7-agent team for less than one hour of agency work.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            One simple plan covers Dan plus Watti, Isla, Fabi, Tikka, Xander, and Lynn across all six platforms.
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
                    ? "border-[#0071E3] bg-gradient-to-b from-[#0071E3]/25 via-[#162033] to-[#11192A] shadow-[0_0_40px_rgba(0,113,227,0.3)] scale-[1.02]"
                    : "border-white/10 bg-[#162033] hover:border-white/25"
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
                  <p className="mt-1 text-xs text-slate-300">{plan.subtitle}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-sm text-slate-400 line-through">
                      {plan.oldPrice}
                    </span>
                    <span className="font-display text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-300">{plan.period}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">{plan.total}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="rounded-full bg-[#10B981]/20 px-2.5 py-1 text-[11px] font-bold text-[#10B981]">
                    {plan.badge}
                  </span>
                  <span className="text-[11px] text-slate-300">All 7 AI agents</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <a
            href={DASHBOARD_URL}
            className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] px-10 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(0,113,227,0.4)] transition-all hover:bg-[#0062C4] hover:scale-[1.03]"
          >
            Put Your Team to Work ({PLANS.find((p) => p.id === selected)?.name})
          </a>
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-[#10B981]" />
            <span>14-day money-back guarantee. Cancel anytime in one click.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Testimonials Masonry ── */
const TESTIMONIALS = [
  {
    title: "Dan's 7 AM brief saved me 10+ hours a week",
    quote:
      "I read Dan's 2-minute brief over coffee, tap approve on Isla's Instagram queue, and see the WhatsApp orders Watti closed while I slept.",
    name: "Nadine M.",
    role: "Online Store Owner",
    initials: "NM",
    color: "#0071E3",
  },
  {
    title: "Watti paid for our whole year in week one",
    quote:
      "We used to lose WhatsApp buyers every evening because nobody could reply fast enough. Watti answers pricing questions in seconds and follows up politely.",
    name: "Boris K.",
    role: "Retail Business Owner",
    initials: "BK",
    color: "#10B981",
  },
  {
    title: "Finally sounds like us on every platform",
    quote:
      "Generic AI writes the exact same robotic caption everywhere. Having Tikka for TikTok hooks and Lynn for LinkedIn actually feels like a real in-house team.",
    name: "Clara D.",
    role: "Founder & Consultant",
    initials: "CD",
    color: "#0071E3",
  },
  {
    title: "Facebook ad comments actually turn into sales",
    quote:
      "Fabi jumps on every 'How much?' comment on our boosted posts in seconds and moves buyers straight into Messenger.",
    name: "Samuel T.",
    role: "Apparel Brand Owner",
    initials: "ST",
    color: "#10B981",
  },
  {
    title: "No more blank-page guilt at 9 PM",
    quote:
      "I drop a quick note to Xander or Dan during lunch and my X threads and LinkedIn posts are written in my voice before dinner.",
    name: "David R.",
    role: "B2B Founder",
    initials: "DR",
    color: "#0F172A",
  },
  {
    title: "One update to Dan reaches all 6 channels",
    quote:
      "We changed our weekend promo once with Dan and every agent updated their posts and DM replies right away.",
    name: "Amira B.",
    role: "Skincare Founder",
    initials: "AB",
    color: "#0071E3",
  },
];

export function TestimonialsSection() {
  const [expanded, setExpanded] = React.useState(false);
  const shown = expanded ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <section className="bg-[#0F172A] py-24 sm:py-28 text-white border-t border-white/10">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center mb-14">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
            How business owners like you got 12 hours a week back.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Real relief from missed DMs, silent feeds, and expensive agency retainers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {shown.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-[22px] border border-white/10 bg-[#162033] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-white">
                    {t.title}
                  </h3>
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white border border-white/15"
                    style={{ backgroundColor: t.color }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div className="mt-2.5 flex gap-0.5 text-[#F5B841]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400">
                {t.name} · {t.role}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
            <span>{expanded ? "Show fewer stories" : "Read more stories"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── 5. FAQ Accordion ── */
const FAQS = [
  {
    q: "Why should I use Kairozi instead of ChatGPT or a scheduler?",
    a: "ChatGPT waits for you to prompt it and cannot watch your live inboxes. Schedulers like Buffer and Hootsuite are empty calendars that still leave you writing every post and replying to every DM. Kairozi gives you six dedicated specialists who post and reply daily, plus Dan to manage them for you.",
  },
  {
    q: "Who is Dan and what is inside my daily Morning Brief?",
    a: "Dan is your lead AI Chief of Staff. Every morning he checks how Watti, Isla, Fabi, Tikka, Xander, and Lynn performed overnight and sends you one short update: DMs answered, leads captured, top posts, and anything waiting for your quick approval.",
  },
  {
    q: "Can I chat directly with each of my six agents?",
    a: "Yes. Message Watti about WhatsApp follow-ups, ask Isla for Instagram post ideas, brainstorm TikTok hooks with Tikka, or tell Dan one goal and let him brief the entire crew.",
  },
  {
    q: "Will anything get posted without my permission?",
    a: "Never unless you turn autopilot on. You can let Watti answer routine WhatsApp questions 24/7 while keeping public posts and comments in one-tap approval mode.",
  },
  {
    q: "Which platforms does Kairozi cover?",
    a: "Kairozi is built specifically for the six social channels that grow your online presence: WhatsApp (Watti), Instagram (Isla), Facebook (Fabi), TikTok (Tikka), X (Xander), and LinkedIn (Lynn).",
  },
  {
    q: "What if Kairozi is not right for my business?",
    a: "Every plan includes a 14-day money-back guarantee. Try Dan and your crew risk-free and cancel in one click anytime.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.15]">
              Questions business owners ask before hiring Kairozi.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Clear answers about Dan, your six social specialists, and how you stay in full control of your brand.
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
                        "h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#0071E3]"
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm sm:text-base text-slate-300 leading-relaxed">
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
