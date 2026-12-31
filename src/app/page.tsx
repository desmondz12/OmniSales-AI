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
import { KAIROZI_CREW } from "@/lib/agents/crew";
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
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F172A]">
      <MarketingNavbar />

      {/* ════════════════════════════════════════════════════════════════
          1. HERO — Clean Kairozi Brand Canvas (#F8FAFC + subtle #0071E3 tint)
         ════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#EEF4FB] pt-[88px] sm:pt-[112px] pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#0071E3]/[0.07] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#10B981]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-6 lg:min-h-[540px]">
            {/* Left Copy Column (Centered on mobile like Sintra, left-aligned on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 space-y-5 sm:space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0071E3]/20 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0071E3] shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                <span>Built for busy business owners</span>
              </div>

              <h1 className="font-display text-[30px] leading-[1.14] sm:text-[48px] lg:text-[52px] font-semibold tracking-tight text-[#0F172A]">
                Run your business. Let Kairozi run your online presence.
              </h1>

              <p className="mx-auto lg:mx-0 max-w-md lg:max-w-none text-base text-slate-600 leading-relaxed">
                You get six dedicated AI agents for WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn.{" "}
                <strong className="font-semibold text-[#0F172A]">Dan</strong> checks on all six and sends you one clear Morning Brief every day.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="#pricing"
                  className="btn-shine inline-flex h-[52px] w-full sm:w-auto sm:flex-1 items-center justify-center rounded-full bg-[#0071E3] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,113,227,0.28)] transition-all hover:bg-[#0062C4] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Put Your Team to Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="#crew"
                  className="inline-flex h-[52px] w-full sm:w-auto items-center justify-center rounded-full border border-slate-300/80 bg-white px-6 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
                >
                  Meet Your 7 Agents
                </Link>
              </div>

              <p className="text-xs text-slate-500">
                14-day money-back guarantee. Cancel anytime in one click.
              </p>

              {/* Mini Avatar Stack */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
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
                <span className="text-xs font-medium text-slate-600 text-left">
                  Dan + all 6 specialists included in every plan
                </span>
              </div>
            </div>

            {/* Right Crew Visual (Appears first on mobile like Sintra hero) */}
            <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center">
              <div className="relative w-full max-w-[460px] lg:max-w-none">
                <img
                  src="/agents/crew-group.png"
                  alt="Your Kairozi Crew: Isla, Watti, Lynn, Dan, Xander, Tikka, and Fabi"
                  className="w-full h-auto object-contain mix-blend-multiply select-none"
                />
              </div>
              <div className="mt-2 hidden sm:flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-500">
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
          2. STATS TRUST STRIP — Pure White (#FFFFFF), Sintra Mobile Card
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-8">
          <h2 className="text-center font-display text-xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            One focused AI crew built{" "}
            <span className="text-[#0071E3]">exclusively for your online presence</span>
          </h2>

          <div className="mt-8 sm:mt-12 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] px-5 divide-y divide-slate-200/80 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:divide-y-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-slate-200">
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
                  className="flex flex-row-reverse sm:flex-col items-center justify-between sm:justify-center text-left sm:text-center py-4 sm:py-0 sm:px-4"
                >
                  <Icon className="h-6 w-6 sm:h-5 sm:w-5 shrink-0 text-[#0071E3] sm:mb-3" />
                  <div className="sm:flex sm:flex-col sm:items-center">
                    <span className="block font-display text-2xl sm:text-4xl font-bold text-[#0F172A]">
                      {item.metric}
                    </span>
                    <span className="mt-0.5 sm:mt-1.5 block text-xs text-slate-500 max-w-[200px] sm:max-w-[160px]">
                      {item.caption}
                    </span>
                  </div>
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
      <section id="automations" className="bg-[#0F172A] py-24 sm:py-32 text-white">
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
          7. INTEGRATIONS — Sintra-Style Minimal Split with Kairozi Phone
         ════════════════════════════════════════════════════════════════ */}
      <section
        id="integrations"
        className="relative overflow-hidden bg-[#0F172A] pt-24 sm:pt-32 pb-16 sm:pb-24 text-white"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
            {/* Left: Minimal headline, owner-focused copy, and 6-platform icon grid */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <h2 className="font-display text-[32px] sm:text-5xl font-semibold tracking-tight leading-[1.08] text-white">
                Connects directly to your social accounts.
              </h2>
              <p className="mt-5 sm:mt-6 text-sm sm:text-base text-slate-300 leading-relaxed">
                Your Kairozi crew does not live in a silo. Each specialist works directly inside the social accounts your customers already message and follow every day. Connect WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn in a few clicks so your agents have the context they need to reply to buyers, publish content, and report back to Dan without manual handoffs. No new processes to learn. Just smarter execution across your channels.
              </p>

              {/* 6-Channel Official Brand Icon Grid (3x2) */}
              <div className="mt-8 sm:mt-9 mx-auto lg:mx-0 grid grid-cols-3 gap-4 max-w-[228px]">
                {/* WhatsApp -> Watti */}
                <Link
                  href="/agents/watti"
                  title="WhatsApp Business · Handled by Watti"
                  aria-label="WhatsApp Business handled by Watti"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 13.97c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42z" />
                  </svg>
                </Link>

                {/* Instagram -> Isla */}
                <Link
                  href="/agents/isla"
                  title="Instagram · Handled by Isla"
                  aria-label="Instagram handled by Isla"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#FEDA75] via-[#FA7E1E] via-40% to-[#962FBF] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                  </svg>
                </Link>

                {/* Facebook -> Fabi */}
                <Link
                  href="/agents/fabi"
                  title="Facebook · Handled by Fabi"
                  aria-label="Facebook handled by Fabi"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </Link>

                {/* TikTok -> Tikka */}
                <Link
                  href="/agents/tikka"
                  title="TikTok · Handled by Tikka"
                  aria-label="TikTok handled by Tikka"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B0F19] border border-white/15 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </Link>

                {/* X (Twitter) -> Xander */}
                <Link
                  href="/agents/xander"
                  title="X (Twitter) · Handled by Xander"
                  aria-label="X handled by Xander"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#162033] border border-white/15 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>

                {/* LinkedIn -> Lynn */}
                <Link
                  href="/agents/lynn"
                  title="LinkedIn · Handled by Lynn"
                  aria-label="LinkedIn handled by Lynn"
                  className="group flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A66C2] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right: Large Kairozi AI Integrations 3D iPhone PNG with #0F172A bottom fade */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[290px] sm:max-w-[480px] lg:max-w-[560px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[320px] rounded-full bg-[#0071E3]/18 blur-[110px]"
                />
                <img
                  src="/mockups/kairozi-integrations-phone.png"
                  alt="Kairozi AI mobile integrations screen showing Facebook, Instagram, TikTok, and LinkedIn connected"
                  className="relative z-10 w-full h-auto select-none drop-shadow-[0_32px_64px_rgba(0,0,0,0.55)]"
                />
                {/* Seamless bottom fade into #0F172A */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          7B. BUILT FOR CAMEROONIAN BUSINESSES — Full-Bleed Minimal Showcase
         ════════════════════════════════════════════════════════════════ */}
      <section
        id="cameroon"
        className="relative flex min-h-[440px] sm:min-h-[75vh] lg:min-h-[90vh] w-full items-end justify-center overflow-hidden bg-[#0F172A]"
      >
        <img
          src="/sections/cameroon-businesses.jpg"
          alt="Built for Cameroonian Businesses with the Kairozi AI crew"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark shadow overlay using Kairozi Secondary (#0F172A) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0F172A]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-32 bg-gradient-to-b from-[#0F172A] via-[#0F172A]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] sm:h-[55%] bg-gradient-to-t from-[#0F172A] from-5% via-[#0F172A]/80 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 pb-10 sm:pb-20 text-center">
          <h2 className="font-display text-[30px] sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white drop-shadow-[0_6px_28px_rgba(15,23,42,0.85)]">
            Built for Cameroonian Businesses
          </h2>
          <p className="mt-3 sm:mt-4 mx-auto max-w-xl text-sm sm:text-lg text-slate-200/90 leading-relaxed">
            Your AI crew answering buyers and growing your online presence. Even while you sleep.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          8. BENEFITS BENTO GRID (3-over-2)
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0F172A] py-24 sm:py-28 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              Why business owners switch from agencies and generic AI to Kairozi.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Consistent reach, fast buyer replies, and full clarity on what works, without a 1,500,000 XAF monthly agency retainer.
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
      <section id="compare" className="bg-[#0F172A] py-24 sm:py-32 text-white">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-xl text-center mb-16">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
              How Kairozi compares
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Built deeper for your online presence than general chatbots or empty scheduling calendars.
            </p>
          </div>

          {/* Mobile-only Sintra-style fixed 5-column comparison grid (zero horizontal scroll) */}
          <div className="md:hidden">
            <div className="grid grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,0.65fr))] items-end gap-1 text-center text-[10px] font-semibold text-slate-400">
              <div className="text-left pb-2.5 pr-1">Feature</div>
              <div className="rounded-t-xl bg-[#0071E3] pt-2.5 pb-2.5 text-white shadow-md">
                <div className="mx-auto mb-1 h-8 w-8 overflow-hidden rounded-lg border border-white bg-[#FEF3C7]">
                  <img
                    src="/agents/dan.png"
                    alt="Dan"
                    className="h-full w-full object-cover object-[center_22%] scale-125"
                  />
                </div>
                <span className="font-display text-[10px] font-bold">Kairozi</span>
              </div>
              <div className="pb-2.5">ChatGPT</div>
              <div className="pb-2.5">Hootsuite</div>
              <div className="pb-2.5">Sintra</div>
            </div>

            <div className="divide-y divide-white/10 rounded-2xl bg-[#162033] border border-white/10 overflow-hidden">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="grid grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,0.65fr))] items-stretch gap-1"
                >
                  <div className="py-3.5 pl-3 pr-1.5 text-[11px] leading-snug font-medium text-slate-200 flex items-center">
                    {row.feature}
                  </div>
                  <div className="flex items-center justify-center bg-[#0071E3]">
                    <Check className="h-4 w-4 text-white stroke-[3]" />
                  </div>
                  {[row.chatgpt, row.hootsuite, row.sintra].map((val, idx) => (
                    <div key={idx} className="flex items-center justify-center py-3.5">
                      {val ? (
                        <Check className="h-4 w-4 text-[#10B981]" />
                      ) : (
                        <XIcon className="h-3.5 w-3.5 text-slate-500" />
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Link
                href="#pricing"
                className="btn-shine flex h-[52px] w-full items-center justify-center rounded-full bg-[#0071E3] text-sm font-semibold text-white shadow-lg"
              >
                Get Kairozi
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Desktop 6-column comparison matrix */}
          <div className="hidden md:block overflow-x-auto pb-4">
            <div className="min-w-[720px] pt-12">
              <div className="grid grid-cols-6 items-end gap-2 px-4 text-center text-xs font-semibold text-slate-400">
                <div className="text-left pb-3">What You Get</div>
                <div className="relative rounded-t-2xl bg-[#0071E3] pt-4 pb-3.5 text-white shadow-lg">
                  <div className="mx-auto -mt-12 mb-2.5 h-16 w-16 overflow-hidden rounded-2xl border-2 border-white bg-[#FEF3C7] shadow-lg">
                    <img
                      src="/agents/dan.png"
                      alt="Dan"
                      className="h-full w-full object-cover object-[center_22%] scale-125"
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
          12. FINAL CTA BANNER — Centered Luminous Stage + Transparent Crew
         ════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0F172A] py-20 sm:py-28 text-white">
        <div className="mx-auto max-w-[1060px] px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-white/10 bg-gradient-to-b from-[#162542] via-[#101C33] to-[#0B1324] px-6 pt-12 pb-8 sm:px-14 sm:pt-16 sm:pb-10 shadow-[0_32px_100px_rgba(0,0,0,0.45)]">
            {/* Ambient Kairozi Brand Spotlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-[280px] w-[480px] -translate-x-1/2 rounded-full bg-[#0071E3]/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 left-1/2 h-[220px] w-[620px] -translate-x-1/2 rounded-full bg-[#10B981]/12 blur-[100px]"
            />

            {/* Centered Copy & CTA */}
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1 text-xs font-semibold text-[#10B981]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Go live in under 10 minutes</span>
              </div>

              <h2 className="mt-5 font-display text-[30px] leading-[1.12] sm:text-5xl font-semibold tracking-tight text-white">
                Hand off your social media today. Wake up to Dan&apos;s brief tomorrow.
              </h2>

              <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed">
                Watti, Isla, Fabi, Tikka, Xander, and Lynn keep your six channels active 24/7 while Dan gives you one crisp 2-minute summary every morning.
              </p>

              <div className="mt-7 flex flex-col items-center gap-3">
                <a
                  href={DASHBOARD_URL}
                  className="btn-shine inline-flex h-[52px] w-full sm:w-auto items-center justify-center rounded-full bg-[#0071E3] px-9 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(0,113,227,0.45)] transition-all hover:bg-[#0062C4] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Put Your Team to Work
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  <span>14-day money-back guarantee · Cancel anytime</span>
                </span>
              </div>
            </div>

            {/* Full-Width Transparent 7-Agent Lineup (Zero white box) */}
            <div className="relative z-10 mx-auto mt-10 sm:mt-12 max-w-[820px]">
              <img
                src="/agents/crew-group-transparent.png"
                alt="Your Kairozi Crew: Isla, Watti, Lynn, Dan, Xander, Tikka, and Fabi"
                className="w-full h-auto object-contain select-none drop-shadow-[0_24px_44px_rgba(0,0,0,0.65)]"
              />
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
