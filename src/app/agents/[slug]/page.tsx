import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { MarketingFooter } from "@/components/marketing/footer";
import {
  AgentAutomationsAccordion,
  AgentFaqAccordion,
} from "@/components/marketing/agent-detail-client";
import { getAgentBySlug, KAIROZI_CREW } from "@/lib/agents/crew";
import { DASHBOARD_URL } from "@/lib/constants";

export function generateStaticParams() {
  return KAIROZI_CREW.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return { title: "Agent Not Found — Kairozi" };
  return {
    title: `Meet ${agent.name} — ${agent.role} | Kairozi`,
    description: agent.shortDesc,
  };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const teammates = KAIROZI_CREW.filter((a) => a.slug !== agent.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <MarketingNavbar />

      {/* 1. Light Editorial Hero (Sintra Soshie-inspired) */}
      <section
        className="pt-[116px] pb-16"
        style={{
          background: `radial-gradient(65% 70% at 80% 70%, ${agent.pastelBg} 0%, #FFFFFF 70%)`,
        }}
      >
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: agent.pastelBg,
                    color: agent.badgeTextColor,
                  }}
                >
                  Meet {agent.name} • {agent.platform}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#0F172A] leading-[1.1]">
                {agent.heroHeadline}
              </h1>

              <ul className="space-y-3">
                {agent.heroBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: agent.accentColor }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/#pricing"
                  className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-b from-[#0F172A] to-[#100C52] px-7 text-sm font-semibold text-white shadow-md"
                >
                  See pricing
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <a
                  href={DASHBOARD_URL}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
                >
                  Chat with {agent.name}
                </a>
              </div>

              {/* Included in all plans team cluster */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {KAIROZI_CREW.map((m) => (
                    <Link
                      key={m.slug}
                      href={`/agents/${m.slug}`}
                      className="h-8 w-8 overflow-hidden rounded-full border-2 border-white shadow-xs"
                      style={{ backgroundColor: m.pastelBg }}
                    >
                      <img
                        src={m.image}
                        alt={m.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </Link>
                  ))}
                </div>
                <p className="text-xs text-slate-500">
                  {agent.name} is part of The Kairozi Crew and included in all plans.
                </p>
              </div>
            </div>

            {/* Right Framed Character Card */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[380px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
                <img
                  src={agent.image}
                  alt={`${agent.name} — ${agent.role}`}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Stat Strip */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xs">
            {agent.stats.map((st) => (
              <div key={st.label} className="text-center">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                  {st.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. You Handle Direction, Agent Handles Execution (Chat Split) */}
      <section className="bg-[#E9EEF3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A] leading-tight">
                You set the direction. {agent.name} handles {agent.platformShort}.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Message {agent.name} directly in plain English whenever you want to launch a promo, review replies, or adjust your voice—and Dan automatically logs every win in your Morning Brief.
              </p>
              <p className="text-sm italic text-slate-500">
                &ldquo;{agent.catchphrase}&rdquo;
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="h-11 w-11 rounded-2xl object-cover object-top"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">
                        {agent.name}
                      </p>
                      <p className="text-xs text-slate-500">{agent.role}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    ● Online
                  </span>
                </div>

                {/* User Bubble */}
                <div className="flex justify-end">
                  <div className="max-w-md rounded-2xl rounded-br-sm bg-[#0071E3] px-4 py-3 text-sm text-white">
                    {agent.chatExample.userMessage}
                  </div>
                </div>

                {/* Agent Reply Bubble */}
                <div className="flex justify-start">
                  <div className="max-w-lg rounded-2xl rounded-bl-sm bg-[#F8FAFC] border border-slate-200/80 px-4 py-3.5 text-sm text-[#0F172A] leading-relaxed">
                    {agent.chatExample.agentReply}
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                      <MessageSquare className="h-3 w-3" />
                      <span>{agent.chatExample.actionBadge}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shared Brand Brain Context Grid */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/10 px-3 py-1 text-xs font-semibold text-[#0071E3] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Shared Kairozi Brand Brain
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              No need to explain twice. {agent.name} remembers your business.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {agent.contextCards.map((c) => (
              <div
                key={c.label}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  {c.label}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {c.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Automation Feature Accordion */}
      <section className="bg-[#E9EEF3] py-20 sm:py-24">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              What {agent.name} automates for you
            </h2>
          </div>
          <AgentAutomationsAccordion agent={agent} />
        </div>
      </section>

      {/* 5. Teammates 3-Card Grid */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
                Meet {agent.name}&apos;s teammates
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every Kairozi plan includes the entire 7-agent social media crew.
              </p>
            </div>
            <Link
              href="/#crew"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0071E3] hover:underline"
            >
              View all 7 agents
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teammates.map((tm) => (
              <Link
                key={tm.slug}
                href={`/agents/${tm.slug}`}
                className="group rounded-[24px] border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:shadow-md hover:border-slate-300"
              >
                <div
                  className="aspect-[3/4] w-full overflow-hidden rounded-2xl"
                  style={{ backgroundColor: tm.pastelBg }}
                >
                  <img
                    src={tm.image}
                    alt={tm.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {tm.name}
                    </h3>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: tm.badgeTextColor }}
                    >
                      {tm.platformShort}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                    {tm.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Light FAQ + Closing CTA */}
      <section className="bg-[#E9EEF3] py-20 sm:py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-12">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
              Questions about {agent.name}
            </h2>
          </div>

          <AgentFaqAccordion agent={agent} />

          <div className="rounded-[28px] bg-[#0F172A] p-8 sm:p-10 text-center text-white">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold">
              Try {agent.name} &amp; the full Kairozi Crew risk-free
            </h3>
            <p className="mt-2 text-sm text-white/70">
              14-day money-back guarantee. Includes Dan + all 6 social media specialists.
            </p>
            <div className="mt-6">
              <Link
                href="/#pricing"
                className="btn-shine inline-flex h-12 items-center justify-center rounded-full bg-[#0071E3] px-8 text-sm font-semibold text-white"
              >
                See pricing
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
