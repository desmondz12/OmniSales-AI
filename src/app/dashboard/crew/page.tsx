import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { KAIROZI_CREW } from "@/lib/agents/crew";

export default function DashboardCrewPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-3 py-1 text-xs font-semibold text-[#0071E3]">
            <Sparkles className="h-3.5 w-3.5" />
            7 Dedicated AI Agents
          </span>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            Your Kairozi Crew
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 max-w-xl">
            Click any specialist to open a direct conversation on the Home composer. Dan oversees all six channels.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
        >
          Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {KAIROZI_CREW.map((agent) => (
          <div
            key={agent.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="aspect-[9/12] w-full overflow-hidden bg-[#0F172A]">
              <img
                src={agent.animatedImage}
                alt={`${agent.name}, ${agent.role}`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  {agent.name}
                </h2>
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: agent.pastelBg,
                    color: agent.badgeTextColor,
                  }}
                >
                  {agent.isLead ? "Lead" : agent.platformShort}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#0071E3]">
                {agent.role}
              </p>
              <p className="mt-2.5 text-xs text-slate-500 leading-relaxed flex-1">
                {agent.shortDesc}
              </p>

              <Link
                href={`/dashboard?agent=${agent.slug}`}
                className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#0F172A] text-xs font-semibold text-white transition-colors hover:bg-[#0071E3]"
              >
                Open in Composer
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
