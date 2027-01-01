import Link from "next/link";
import { ArrowRight, Link2, ShieldCheck } from "lucide-react";
import { PLATFORM_AGENTS } from "@/lib/agents/crew";

export default function DashboardConnectPage() {
  return (
    <div className="mx-auto w-full max-w-[960px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-3 py-1 text-xs font-semibold text-[#0071E3]">
            <Link2 className="h-3.5 w-3.5" />
            One-Click Official OAuth · Milestone 3B
          </span>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            Connect Accounts
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-500">
            Link each social account directly to its specialist with zero webhooks or technical setup.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
        >
          Back to Home
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PLATFORM_AGENTS.map((agent) => (
          <div
            key={agent.slug}
            className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80"
                style={{ backgroundColor: agent.pastelBg }}
              >
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-display text-sm font-semibold text-[#0F172A]">
                  {agent.platform}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Handled by {agent.name}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                  Not connected yet
                </span>
              </div>
            </div>

            <Link
              href={`/dashboard?agent=${agent.slug}`}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#0F172A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0071E3]"
            >
              Setup Next
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-xs text-slate-600">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
        <p>
          Live Meta, WhatsApp, TikTok, X, and LinkedIn OAuth buttons will connect here in Milestone 3B using official platform sign-in flows only.
        </p>
      </div>
    </div>
  );
}
