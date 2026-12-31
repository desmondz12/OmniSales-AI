import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Globe2,
  Layers,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Wallet,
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
  "Dan · Daily Morning Brief",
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
    feature: "Dedicated AI specialist for each of your 6 platforms",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "Lead manager (Dan) sending one daily Morning Brief",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "24/7 instant replies to WhatsApp, IG, FB, and TikTok DMs",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: false,
  },
  {
    feature: "Publishes and schedules directly to your social accounts",
    kairozi: true,
    chatgpt: false,
    hootsuite: true,
    buffer: true,
    sintra: true,
  },
  {
    feature: "Remembers your brand voice and pricing across all channels",
    kairozi: true,
    chatgpt: false,
    hootsuite: false,
    buffer: false,
    sintra: true,
  },
  {
    feature: "Native tone per app (TikTok hooks vs. LinkedIn authority)",
    kairozi: true,
    chatgpt: true,
    hootsuite: false,
    buffer: false,
    sintra: true,
  },
  {
    feature: "Built 100% for growing your online presence and sales",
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
          1. HERO — Clean Kairozi Brand Canvas (#F8FAFC + subtle #0071E3 tint)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#EEF4FB] pt-[112px] pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#0071E3]/[0.07] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#10B981]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 min-h-[540px]">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0071E3]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0071E3] shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>Built for busy business owners</span>
              </div>

              <h1 className="font-display text-4xl sm:text-[52px] font-semibold tracking-tight text-[#0F172A] leading-[1.08]">
                Run your business. Let Kairozi run your online presence.
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">
                You get six dedicated AI agents for WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn.{" "}
                <strong className="font-semibold text-[#0F172A]">Dan</strong> checks on all six and sends you one clear Morning Brief every day.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="#pricing"
                  className="btn-shine inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#0071E3] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,113,227,0.28)] transition-all hover:bg-[#0062C4] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Put Your Team to Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="#crew"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300/80 bg-white px-6 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                >
                  Meet Your 7 Agents
                </Link>
              </div>

              <p className="text-xs text-slate-500">
                14-day money-back guarantee. Cancel anytime in one click.
              </p>

              {/* Mini Avatar Stack */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex -space-x-2">
                  {KAIROZI_CREW.map((agent) => (
                    <Link
                      key={agent.slug}
                      href={`/agents/${agent.slug}`}
                      title={`${agent.name} (${agent.platformShort})`}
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
                  Dan + all 6 specialists included in every plan
                </span>
              </div>
            </div>

            {/* Right Crew Visual */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full">
                <img
                  src="/agents/crew-group.png"
                  alt="Your Kairozi Crew: Isla, Watti, Lynn, Dan, Xander, Tikka, and Fabi"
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
        <div className="relative mt-12 border-t border-slate-200/80 pt-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#EEF4FB] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#EEF4FB] to-transparent" />
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_PLATFORMS, ...MARQUEE_PLATFORMS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="text-sm font-semibold tracking-tight text-slate-500 whitespace-nowrap"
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
            <span className="text-[#0071E3]">exclusively for your online presence</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-slate-200">
            {[
              { icon: Bot, metric: "7 Agents", caption: "6 specialists + Dan leading them" },
              { icon: Layers, metric: "6 Channels", caption: "WA, IG, FB, TikTok, X & LI" },
              { icon: Sun, metric: "7:00 AM", caption: "Your daily Morning Brief from Dan" },
              { icon: Zap, metric: "< 5 sec", caption: "Fast replies before buyers leave" },
              { icon: Clock, metric: "12+ hrs", caption: "Saved every week for owners" },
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
                  <span className="mt-1.5 text-xs text-slate-500 max-w-[160px]">
                    {item.caption}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3. PROBLEM / SOLUTION SPLIT — Kairozi Background (#F8FAFC)
         ════════════════════════════════════════════════════════════════ */}
      <ProblemSolutionSection />

      {/* ════════════════════════════════════════════════════════════════
          4. INTERACTIVE 3D AGENT CARD CAROUSEL — Kairozi Secondary (#0F172A)
         ════════════════════════════════════════════════════════════════ */}
      <CrewCarousel />

      {/* ════════════════════════════════════════════════════════════════
          5. AUTOMATION BENTO SHOWCASE — Strictly Kairozi Palette
             (#0071E3 Primary | #10B981 Emerald-Teal | #0F172A + Gold Nuance)
         ════════════════════════════════════════════════════════════════ */}
      <section id="automations" className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12]">
              Stop losing customers because you are too busy to post and reply.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Talk directly with any agent like texting a teammate, or let Dan keep all six channels moving every day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Row 1 Full-Width Primary Blue (#0071E3) — Isla (Instagram) */}
            <div className="lg:col-span-2 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0071E3] via-[#0062C4] to-[#0B3B78] p-7 sm:p-10 border border-white/15 shadow-[0_24px_70px_rgba(0,113,227,0.28)]">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
                <div className="md:col-span-6 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                    Isla · Your Instagram Specialist
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold leading-tight text-white">
                    &ldquo;Isla, keep my Instagram active this week and reply to every DM.&rdquo;
                  </h3>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    Isla plans your carousels, writes captions in your voice, and answers comment and DM inquiries before interested buyers scroll away.
                  </p>
                  <Link
                    href="/agents/isla"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:underline"
                  >
                    See how Isla works
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="md:col-span-6 flex items-end justify-center gap-4">
                  <div className="w-52 rounded-2xl bg-white p-4 text-[#0F172A] shadow-2xl">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#0071E3]">
                      Ready for You · 4 Posts
                    </p>
                    <p className="mt-1.5 text-xs font-semibold">
                      Weekly Offer Carousel (5 Slides)
                    </p>
                    <div className="mt-3 space-y-1.5 text-[11px] text-slate-600">
                      <div className="rounded-lg bg-[#F8FAFC] px-2.5 py-1.5">
                        ✓ Written in your voice
                      </div>
                      <div className="rounded-lg bg-[#10B981]/10 px-2.5 py-1.5 text-[#047857] font-medium">
                        ✓ 19 DMs answered overnight
                      </div>
                    </div>
                  </div>
                  <img
                    src="/agents/isla.png"
                    alt="Isla, Instagram AI Agent"
                    className="h-56 w-44 rounded-2xl object-cover shadow-2xl border border-white/25"
                  />
                </div>
              </div>
            </div>

            {/* Row 2 Left Emerald-Teal (#10B981) — Watti (WhatsApp) */}
            <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#10B981] via-[#059669] to-[#064E3B] p-7 sm:p-8 border border-white/15 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                  Watti · Your WhatsApp Closer
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  &ldquo;Watti, reply to every WhatsApp buyer in under five seconds.&rdquo;
                </h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  Answers pricing, stock, and delivery questions 24/7 and follows up with warm chats so ready buyers never go to a competitor.
                </p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex-1 rounded-2xl bg-white p-3.5 text-[#0F172A] shadow-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#047857]">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Live</span>
                  </div>
                  <p className="text-slate-600">
                    &ldquo;Hi! Yes, we have it in stock today. Here is your quick order link.&rdquo;
                  </p>
                </div>
                <img
                  src="/agents/watti.png"
                  alt="Watti, WhatsApp AI Agent"
                  className="h-40 w-32 shrink-0 rounded-2xl object-cover shadow-xl border border-white/25"
                />
              </div>
            </div>

            {/* Row 2 Right Secondary Navy (#162033) + Gold Nuance (#F5B841) — Dan */}
            <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1E293B] via-[#162033] to-[#0F172A] p-7 sm:p-8 border border-[#F5B841]/35 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B841]/15 px-3 py-1 text-xs font-semibold text-[#F5B841]">
                  Dan · Your Chief of Staff
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                  &ldquo;One manager. One Morning Brief. Zero guesswork for you.&rdquo;
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Dan checks on all six specialists overnight and sends you a 2-minute Morning Brief showing what sold, which channel worked best, and what needs your approval.
                </p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="flex-1 rounded-2xl bg-white p-3.5 text-[#0F172A] shadow-xl text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-[#B45309]">
                    <Sun className="h-3.5 w-3.5" />
                    <span>7:00 AM Brief Ready</span>
                  </div>
                  <p className="text-slate-600">
                    6/6 agents active · 4 WhatsApp orders · 2 LinkedIn calls · 6 posts queued.
                  </p>
                </div>
                <img
                  src="/agents/dan.png"
                  alt="Dan, Kairozi Chief of Staff"
                  className="h-40 w-32 shrink-0 rounded-2xl object-cover shadow-xl border border-[#F5B841]/35"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          6. INTERACTIVE 4-STEP SETUP
         ════════════════════════════════════════════════════════════════ */}
      <HowItWorksSection />

      {/* ════════════════════════════════════════════════════════════════
          7. YOUR 6 CHANNELS HUB
         ════════════════════════════════════════════════════════════════ */}
      <section id="integrations" className="bg-[#0F172A] py-24 sm:py-28 text-white border-t border-white/10">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Your online presence, covered on every channel that brings in buyers.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              No scattered tools you never open. One dedicated specialist for every handle that matters to your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLATFORM_AGENTS.map((agent) => (
              <Link
                key={agent.slug}
                href={`/agents/${agent.slug}`}
                className="group flex items-center gap-4 rounded-[22px] border border-white/10 bg-[#162033] p-4 transition-all hover:border-[#0071E3]/60 hover:bg-[#1B2840]"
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
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#10B981]">
                    Handled by {agent.name}
                  </p>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-300">
                    {agent.catchphrase}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7B. BUILT FOR CAMEROONIAN BUSINESSES — Editorial Showcase
         ════════════════════════════════════════════════════════════════ */}
      <section
        id="cameroon"
        className="relative bg-[#F8FAFC] py-24 sm:py-32 text-[#0F172A] border-t border-slate-200/80"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>Douala · Yaoundé · Buea · Bamenda · Nationwide</span>
            </div>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0F172A]">
              Built for Cameroonian Businesses
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              From busy boutiques in Douala to growing brands in Yaoundé and Buea, your customers shop right inside WhatsApp, Instagram, and Facebook. Kairozi is designed for how commerce actually moves here.
            </p>
          </div>

          {/* Full-bleed framed showcase card so every agent and detail shines */}
          <div className="mt-12 overflow-hidden rounded-[32px] border border-slate-200/90 bg-white p-2.5 sm:p-3.5 shadow-[0_28px_80px_rgba(15,23,42,0.10)]">
            <div className="overflow-hidden rounded-[24px] bg-[#0F172A]">
              <img
                src="/sections/cameroon-businesses.jpg"
                alt="Cameroonian business owner working alongside his seven Kairozi AI agents on the shop counter"
                className="w-full h-auto aspect-[16/9] object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-3 pt-4 pb-2 sm:px-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0071E3]/10 text-[#0071E3]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[#0F172A]">
                    Your full 7-agent crew, working behind the counter 24/7
                  </p>
                  <p className="text-xs text-slate-500">
                    Answer buyers fast, post every day, and keep every order moving without hiring a big agency.
                  </p>
                </div>
              </div>

              <a
                href={DASHBOARD_URL}
                className="btn-shine inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#0071E3] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#0062C4] transition-colors"
              >
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 3 Local-Reality Pillars */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Globe2,
                accentBg: "bg-[#0071E3]/10 text-[#0071E3]",
                title: "Bilingual by default",
                body: "Your crew replies naturally in English and French, matching the warmth and phrasing your local customers expect.",
              },
              {
                icon: Smartphone,
                accentBg: "bg-[#10B981]/10 text-[#047857]",
                title: "WhatsApp-first selling",
                body: "Buyers here ask prices and delivery fees on WhatsApp first. Watti replies in seconds so you close sales even while you sleep.",
              },
              {
                icon: Wallet,
                accentBg: "bg-[#0F172A]/10 text-[#0F172A]",
                title: "Ready for local payments & delivery",
                body: "Guide customers cleanly through MTN MoMo, Orange Money, and city delivery details while Dan tracks every order for your Morning Brief.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-sm"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.accentBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          8. BENEFITS BENTO GRID (3-over-2)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0F172A] py-24 sm:py-28 text-white border-t border-white/10">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Why business owners switch from agencies and generic AI to Kairozi.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Consistent reach, fast buyer replies, and full clarity on what works, without a $3,000 monthly retainer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {[
              {
                span: "md:col-span-2",
                title: "Never sound robotic",
                body: "Tikka writes sharp TikTok hooks while Lynn writes grounded LinkedIn posts. No more copy-pasting the same generic caption across every app.",
                tag: "Native Per Channel",
              },
              {
                span: "md:col-span-2",
                title: "Catch buyers before they leave",
                body: "Watti, Isla, and Fabi reply in seconds while your customers are ready to buy, even at night or during your busiest rush.",
                tag: "24/7 Instant Replies",
              },
              {
                span: "md:col-span-2",
                title: "Know what actually brings sales",
                body: "Skip vanity likes. Dan's 7 AM Morning Brief tells you which channel drove real inquiries, bookings, and orders yesterday.",
                tag: "Dan's Morning Brief",
              },
              {
                span: "md:col-span-3",
                title: "Text your agents like real teammates",
                body: "Have a new offer or a quick idea? Chat directly with Watti, Isla, Fabi, Tikka, Xander, or Lynn anytime, or tell Dan once and let him update the whole team.",
                tag: "Direct 1-on-1 Chat",
              },
              {
                span: "md:col-span-3",
                title: "Stay consistent through your busiest weeks",
                body: "One silent week can erase months of reach. Your six specialists keep your online presence active every single day so your pipeline never dries up.",
                tag: "Zero Blank-Page Burnout",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`${card.span} flex flex-col justify-between rounded-[24px] border border-white/10 bg-[#162033] p-6 sm:p-7`}
              >
                <div>
                  <span className="inline-block rounded-full bg-[#0071E3]/20 px-3 py-1 text-[11px] font-semibold text-[#60A5FA]">
                    {card.tag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          9. COMPETITOR COMPARISON MATRIX — Highlighted #0071E3 Column
         ════════════════════════════════════════════════════════════════ */}
      <section id="compare" className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-xl text-center mb-16">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              How Kairozi compares
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Built deeper for your online presence than general chatbots or empty scheduling calendars.
            </p>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-6 items-end gap-2 px-4 pb-3 text-center text-xs font-semibold text-slate-400">
                <div className="text-left">What You Get</div>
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

              <div className="space-y-2">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.feature}
                    className="grid grid-cols-6 items-center gap-2 rounded-2xl bg-[#162033] border border-white/5 px-4"
                  >
                    <div className="py-4 text-xs sm:text-sm font-medium text-slate-200">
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
                            <Check className="h-4 w-4 text-[#10B981]" />
                          ) : (
                            <XIcon className="h-4 w-4 text-slate-500" />
                          )}
                        </div>
                      )
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-6 gap-2 px-4">
                <div />
                <div className="rounded-b-2xl bg-[#0071E3] p-3 text-center">
                  <Link
                    href="#pricing"
                    className="inline-flex w-full items-center justify-center rounded-full bg-white py-2 text-xs font-bold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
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
          10. PRICING TEASER
         ════════════════════════════════════════════════════════════════ */}
      <PricingSection />

      {/* ════════════════════════════════════════════════════════════════
          11. TESTIMONIALS
         ════════════════════════════════════════════════════════════════ */}
      <TestimonialsSection />

      {/* ════════════════════════════════════════════════════════════════
          12. FINAL CTA BANNER
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0F172A] py-24 sm:py-32 text-white border-t border-white/10">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="rounded-[32px] border border-[#0071E3]/40 bg-gradient-to-br from-[#162033] via-[#0F172A] to-[#0B1F3A] p-8 sm:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-semibold text-[#10B981]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Go live in under 10 minutes</span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                  Hand off your social media today. Wake up to your first Morning Brief tomorrow.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  Let Watti, Isla, Fabi, Tikka, Xander, and Lynn keep your online presence active 24/7 while Dan gives you a crisp 2-minute update every morning.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={DASHBOARD_URL}
                    className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] px-8 text-sm font-semibold text-white shadow-lg hover:bg-[#0062C4] transition-colors"
                  >
                    Put Your Team to Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                    14-day money-back guarantee
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-white p-4 shadow-2xl">
                  <img
                    src="/agents/crew-group.png"
                    alt="Your Kairozi Crew"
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
          14. DARK FOOTER (#0F172A)
         ════════════════════════════════════════════════════════════════ */}
      <MarketingFooter />
    </div>
  );
}
