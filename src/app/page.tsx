import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  X as XIcon,
  Zap,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingFooter } from "@/components/marketing/footer";
import { CrewCarousel } from "@/components/marketing/crew-carousel";
import {
  FaqSection,
  HowItWorksSection,
  PricingSection,
  ProblemSolutionSection,
  TestimonialsSection,
} from "@/components/marketing/interactive-sections";
import { KAIROZI_CREW, PLATFORM_AGENTS } from "@/lib/agents/crew";
import { DASHBOARD_URL } from "@/lib/constants";

const MARQUEE_PLATFORMS = [
  "WhatsApp Business",
  "Instagram Direct & Reels",
  "Facebook Pages & Messenger",
  "TikTok Business",
  "X (Twitter)",
  "LinkedIn Executive & Pages",
  "Dan • Daily Morning Brief",
];

const COMPARISON_ROWS: Array<{
  feature: string;
  kairozi: boolean;
  chatgpt: boolean;
  hootsuite: boolean;
  buffer: boolean;
  sintra: boolean;
}> = [
  {
    feature: "Dedicated AI agent per social platform (6 specialists)",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "Lead AI Chief of Staff (Dan) + Daily Morning Brief",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "24/7 WhatsApp, IG, FB & TikTok DM replies",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "Posts & schedules directly to social platforms",
    kairozi: true,
    chatgpt: false,
    hootsuite: true,
    buffer: true,
    sintra: true,
  },
  {
    feature: "Shared brand memory across every channel",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: true,
  },
  {
    feature: "Platform-native scripts, hooks & comment replies",
    kairozi: true,
    chatgpt: true,
    hootsuite: false,
    buffer: false,
    sintra: true,
  },
  {
    feature: "Built 100% for social media growth & sales",
    kairozi: true,
    chatgpt: false,
    hootsuite: true,
    buffer: true,
    sintra: false,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <MarketingNavbar />

      {/* ════════════════════════════════════════════════════════════════
          1. HERO — Soft Blush-Pink to Cool Slate Gradient (Sintra-inspired)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FCEEF5] via-[#F4F2F8] to-[#E9EEF3] pt-[112px] pb-8">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 min-h-[540px]">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0071E3]">
                AI SOCIAL MEDIA CREW FOR MODERN BRANDS
              </p>

              <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-tight text-[#0F172A] leading-[1.08]">
                Meet Dan and your social media AI crew. Now you really can be everywhere.
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">
                Six dedicated AI agents for WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn—each trained for their platform—led by{" "}
                <strong className="font-semibold text-[#0F172A]">Dan</strong>, who checks on your crew and briefs you every morning.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="#pricing"
                  className="btn-shine inline-flex h-12 flex-1 items-center justify-center rounded-full bg-gradient-to-b from-[#0F172A] to-[#100C52] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(15,23,42,0.22)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="#crew"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300/80 bg-white/80 px-6 text-sm font-semibold text-[#0F172A] backdrop-blur-sm hover:bg-white transition-colors"
                >
                  Meet the 7 agents
                </Link>
              </div>

              {/* Mini Avatar Stack */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex -space-x-2">
                  {KAIROZI_CREW.map((agent) => (
                    <Link
                      key={agent.slug}
                      href={`/agents/${agent.slug}`}
                      title={`${agent.name} — ${agent.platformShort}`}
                      className="h-8 w-8 overflow-hidden rounded-full border-2 border-white shadow-xs transition-transform hover:z-10 hover:scale-110"
                      style={{ backgroundColor: agent.pastelBg }}
                    >
                      <img
                        src={agent.image}
                        alt={agent.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </Link>
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-600">
                  All 7 AI agents included in every plan
                </span>
              </div>
            </div>

            {/* Right Crew Visual */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full">
                <img
                  src="/agents/crew-group.png"
                  alt="The Kairozi Crew — Isla, Watti, Lynn, Dan, Xander, Tikka, and Fabi"
                  className="w-full h-auto object-contain mix-blend-multiply select-none"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-500">
                <span>Isla (IG)</span>
                <span>·</span>
                <span>Watti (WA)</span>
                <span>·</span>
                <span>Lynn (LI)</span>
                <span>·</span>
                <span className="text-[#0F172A]">Dan (Lead)</span>
                <span>·</span>
                <span>Xander (X)</span>
                <span>·</span>
                <span>Tikka (TT)</span>
                <span>·</span>
                <span>Fabi (FB)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Platform Marquee */}
        <div className="relative mt-12 border-t border-slate-300/50 pt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#E9EEF3] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#E9EEF3] to-transparent" />
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_PLATFORMS, ...MARQUEE_PLATFORMS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="text-sm font-semibold tracking-tight text-slate-500/80 whitespace-nowrap"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2. STATS TRUST STRIP — Pure White (#FFFFFF)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 border-b border-slate-100">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <h2 className="text-center font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            One focused AI crew built{" "}
            <span className="text-slate-400">exclusively for social media</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-slate-200">
            {[
              { icon: Bot, metric: "7 Agents", caption: "6 platform specialists + Dan" },
              { icon: Layers, metric: "6 Channels", caption: "WA, IG, FB, TikTok, X & LI" },
              { icon: Sun, metric: "7:00 AM", caption: "Daily Morning Brief by Dan" },
              { icon: Zap, metric: "< 5 sec", caption: "Instant DM reply speed" },
              { icon: Clock, metric: "24 / 7", caption: "Always-on social execution" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.metric}
                  className="flex flex-col items-center text-center px-4"
                >
                  <Icon className="h-5 w-5 text-[#0071E3] mb-3" />
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
                    {item.metric}
                  </span>
                  <span className="mt-1.5 text-xs text-slate-500 max-w-[150px]">
                    {item.caption}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3. PROBLEM / SOLUTION SPLIT — Cool Slate Gray (#E9EEF3)
         ════════════════════════════════════════════════════════════════ */}
      <ProblemSolutionSection />

      {/* ════════════════════════════════════════════════════════════════
          4. INTERACTIVE 3D AGENT CARD CAROUSEL — Pure Black (#000000)
         ════════════════════════════════════════════════════════════════ */}
      <CrewCarousel />

      {/* ════════════════════════════════════════════════════════════════
          5. AUTOMATION BENTO SHOWCASE — Pure Black (#000000)
         ════════════════════════════════════════════════════════════════ */}
      <section id="automations" className="bg-black py-24 sm:py-32 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Employ a social media crew that works. Even while you sleep.
            </h2>
            <p className="mt-4 text-base text-white/60">
              Chat directly with any agent—or let Dan coordinate posts, DMs, comments, and daily briefs on autopilot.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Row 1 Full-Width Purple Card — Isla (Instagram) */}
            <div className="lg:col-span-2 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#7E22CE] via-[#9333EA] to-[#4C1D95] p-7 sm:p-10 border border-white/15">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
                <div className="md:col-span-6 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                    Isla • Instagram Manager
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight text-white">
                    &ldquo;Isla, schedule this week&apos;s Instagram posts and answer our DMs.&rdquo;
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    Isla plans your carousels, writes captions in your voice, turns comment keywords into instant DMs, and queues everything for peak engagement.
                  </p>
                  <Link
                    href="/agents/isla"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:underline"
                  >
                    Explore Isla
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="md:col-span-6 flex items-end justify-center gap-4">
                  <div className="w-52 rounded-2xl bg-white p-4 text-[#0F172A] shadow-2xl">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-purple-600">
                      Review Queue • 4 Posts
                    </p>
                    <p className="mt-1.5 text-xs font-semibold">
                      Launch Carousel — Slide 1–5
                    </p>
                    <div className="mt-3 space-y-1.5 text-[11px] text-slate-600">
                      <div className="rounded-lg bg-purple-50 px-2.5 py-1.5">
                        ✓ Caption &amp; hooks written
                      </div>
                      <div className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-emerald-800">
                        ✓ 19 DMs answered overnight
                      </div>
                    </div>
                  </div>
                  <img
                    src="/agents/isla.png"
                    alt="Isla — Instagram AI Agent"
                    className="h-56 w-44 rounded-2xl object-cover shadow-2xl border border-white/25"
                  />
                </div>
              </div>
            </div>

            {/* Row 2 Left — Watti (WhatsApp) */}
            <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#059669] via-[#10B981] to-[#064E3B] p-7 sm:p-8 border border-white/15 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  Watti • WhatsApp Sales
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  &ldquo;Watti, close every warm WhatsApp inquiry.&rdquo;
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Replies in seconds with accurate pricing, answers product questions naturally, and follows up on quiet chats so no buyer slips away.
                </p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex-1 rounded-2xl bg-white/95 p-3.5 text-[#0F172A] shadow-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Live</span>
                  </div>
                  <p className="text-slate-600">
                    &ldquo;Hi! Yes, we have it in stock—here&apos;s your quick checkout link.&rdquo;
                  </p>
                </div>
                <img
                  src="/agents/watti.png"
                  alt="Watti — WhatsApp AI Agent"
                  className="h-40 w-32 shrink-0 rounded-2xl object-cover shadow-xl border border-white/25"
                />
              </div>
            </div>

            {/* Row 2 Right — Dan (Chief of Staff / Morning Brief) */}
            <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#D97706] via-[#B45309] to-[#451A03] p-7 sm:p-8 border border-white/15 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  Dan • Chief of Staff
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  &ldquo;Dan, give me my 7 AM Morning Brief.&rdquo;
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  Dan audits Watti, Isla, Fabi, Tikka, Xander, and Lynn overnight and sends one clear daily brief with wins, hot leads, and next moves.
                </p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex-1 rounded-2xl bg-white/95 p-3.5 text-[#0F172A] shadow-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-amber-700">
                    <Sun className="h-3.5 w-3.5" />
                    <span>7:00 AM Brief Ready</span>
                  </div>
                  <p className="text-slate-600">
                    6/6 agents green • 4 WhatsApp orders • 2 LinkedIn calls • 6 posts queued.
                  </p>
                </div>
                <img
                  src="/agents/dan.png"
                  alt="Dan — Kairozi Chief of Staff"
                  className="h-40 w-32 shrink-0 rounded-2xl object-cover shadow-xl border border-white/25"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          6. INTERACTIVE 4-STEP SETUP — Pure Black (#000000)
         ════════════════════════════════════════════════════════════════ */}
      <HowItWorksSection />

      {/* ════════════════════════════════════════════════════════════════
          7. INTEGRATIONS HUB — 6 Dedicated Social Platforms
         ════════════════════════════════════════════════════════════════ */}
      <section id="integrations" className="bg-black py-24 sm:py-28 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Built natively for the 6 social channels that drive revenue.
            </h2>
            <p className="mt-4 text-base text-white/60">
              No bloat. No scattered integrations you don&apos;t use. Deep native workflows for every handle you care about.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLATFORM_AGENTS.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="group flex items-center gap-4 rounded-[22px] border border-white/10 bg-[#121214] p-4 transition-all hover:border-white/25 hover:bg-[#18181B]"
              >
                <div
                  className="h-16 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10"
                  style={{ backgroundColor: agent.pastelBg }}
                >
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold text-white">
                      {agent.platform}
                    </span>
                    <ArrowRight className="h-4 w-4 text-white/35 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium" style={{ color: agent.accentColor }}>
                    Managed by {agent.name}
                  </p>
                  <p className="mt-1 line-clamp-1 text-xs text-white/55">
                    {agent.catchphrase}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          8. BENEFITS BENTO GRID (3-over-2) — Pure Black (#000000)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-black py-24 sm:py-28 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              The benefits of hiring a social AI crew
            </h2>
            <p className="mt-4 text-base text-white/60">
              Consistent publishing, instant replies, and executive oversight—without agency retainers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {[
              {
                span: "md:col-span-2",
                title: "Platform-native execution",
                body: "Tikka thinks in 3-second TikTok hooks while Lynn writes boardroom-ready LinkedIn posts—never copy-paste generic text.",
                tag: "6 Specialist Brains",
              },
              {
                span: "md:col-span-2",
                title: "Instant DM response speed",
                body: "Watti, Isla, and Fabi reply to buyers in seconds while intent is hot, even at 2 AM or during busy weekends.",
                tag: "< 5s Average Reply",
              },
              {
                span: "md:col-span-2",
                title: "One Morning Brief from Dan",
                body: "Skip opening 6 dashboards. Dan audits every agent overnight and hands you one 60-second briefing each morning.",
                tag: "7:00 AM Daily Digest",
              },
              {
                span: "md:col-span-3",
                title: "Direct 1-on-1 chat with every agent",
                body: "Talk directly to any agent when you want to brainstorm a Reel, tweak a thread, or follow up with a VIP client—just like messaging a real teammate.",
                tag: "Interactive Crew Chat",
              },
              {
                span: "md:col-span-3",
                title: "Shared brand memory, zero repetition",
                body: "Upload your offers, tone, and FAQs once. Dan syncs updates across all 6 channels instantly so your entire social presence speaks with one voice.",
                tag: "Unified Brand Brain",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`${card.span} flex flex-col justify-between rounded-[24px] border border-white/10 bg-[#141416] p-6 sm:p-7`}
              >
                <div>
                  <span className="inline-block rounded-full bg-[#0071E3]/15 px-3 py-1 text-[11px] font-semibold text-[#3B82F6]">
                    {card.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          9. COMPETITOR COMPARISON MATRIX — Highlighted Kairozi Column
         ════════════════════════════════════════════════════════════════ */}
      <section id="compare" className="bg-black py-24 sm:py-32 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-xl text-center mb-16">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              How Kairozi compares
            </h2>
            <p className="mt-3 text-base text-white/60">
              Built deeper for social media than general-purpose AI tools or legacy schedulers.
            </p>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="min-w-[720px]">
              {/* Header Row */}
              <div className="grid grid-cols-6 items-end gap-2 px-4 pb-3 text-center text-xs font-semibold text-white/55">
                <div className="text-left">Capability</div>
                <div className="relative rounded-t-2xl bg-[#0071E3] pt-5 pb-3 text-white shadow-lg">
                  <div className="mx-auto -mt-12 mb-2 h-14 w-14 overflow-hidden rounded-2xl border-2 border-white bg-[#FEF3C7] shadow-md">
                    <img
                      src="/agents/dan.png"
                      alt="Dan"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span className="font-display text-sm font-bold">Kairozi</span>
                </div>
                <div className="pb-3">ChatGPT</div>
                <div className="pb-3">Hootsuite</div>
                <div className="pb-3">Buffer</div>
                <div className="pb-3">Sintra</div>
              </div>

              {/* Feature Rows */}
              <div className="space-y-2">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-6 items-center gap-2 rounded-2xl bg-[#141416] border border-white/5 px-4"
                  >
                    <div className="py-4 text-xs sm:text-sm font-medium text-white/85">
                      {row.feature}
                    </div>
                    <div className="flex h-full items-center justify-center bg-[#0071E3] py-4">
                      <Check className="h-4 w-4 text-white stroke-[3]" />
                    </div>
                    {[row.chatgpt, row.hootsuite, row.buffer, row.sintra].map(
                      (val, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-center py-4"
                        >
                          {val ? (
                            <Check className="h-4 w-4 text-emerald-400" />
                          ) : (
                            <XIcon className="h-4 w-4 text-rose-500/70" />
                          )}
                        </div>
                      )
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom CTA under Kairozi column */}
              <div className="grid grid-cols-6 gap-2 px-4">
                <div />
                <div className="rounded-b-2xl bg-[#0071E3] p-3 text-center">
                  <Link
                    href="#pricing"
                    className="inline-flex w-full items-center justify-center rounded-full bg-white py-2 text-xs font-bold text-[#0F172A] hover:bg-slate-100 transition-colors"
                  >
                    Get Kairozi
                  </Link>
                </div>
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          10. PRICING TEASER — 3 Interactive Radio Cards
         ════════════════════════════════════════════════════════════════ */}
      <PricingSection />

      {/* ════════════════════════════════════════════════════════════════
          11. TESTIMONIALS MASONRY
         ════════════════════════════════════════════════════════════════ */}
      <TestimonialsSection />

      {/* ════════════════════════════════════════════════════════════════
          12. FINAL CTA BANNER — Pure Black (#000000)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-black py-24 sm:py-32 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="rounded-[32px] border border-white/15 bg-gradient-to-br from-[#0F172A] via-[#0B1120] to-black p-8 sm:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/20 px-3 py-1 text-xs font-semibold text-[#60A5FA]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ready in under 3 minutes</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                  Your dedicated social media AI team is ready to clock in.
                </h2>
                <p className="text-base text-white/65 leading-relaxed">
                  Let Watti, Isla, Fabi, Tikka, Xander, and Lynn run your 6 social channels—while Dan keeps you in command with one Morning Brief.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={DASHBOARD_URL}
                    className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] px-8 text-sm font-semibold text-white shadow-lg hover:bg-[#0077ED] transition-colors"
                  >
                    Get Kairozi
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
                    <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                    14-day money-back guarantee
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-white p-4 shadow-2xl">
                  <img
                    src="/agents/crew-group.png"
                    alt="The Kairozi Crew"
                    className="w-full h-auto rounded-2xl object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          13. FAQ ACCORDION
         ════════════════════════════════════════════════════════════════ */}
      <FaqSection />

      {/* ════════════════════════════════════════════════════════════════
          14. DARK FOOTER
         ════════════════════════════════════════════════════════════════ */}
      <MarketingFooter />
    </div>
  );
}
