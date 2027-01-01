import Link from "next/link";
import { ArrowRight, CheckCircle2, Sun } from "lucide-react";

export default function DashboardApprovalsPage() {
  return (
    <div className="mx-auto w-full max-w-[920px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#B45309]">
            <Sun className="h-3.5 w-3.5" />
            Dan&apos;s Daily Brief · Milestone 3C
          </span>
          <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
            Approvals &amp; 7 AM Morning Brief
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-500">
            Review drafted posts, sensitive replies, and Dan&apos;s daily summary in one tap before anything publishes.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
        >
          Back to Home
        </Link>
      </div>

      <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-[0_6px_28px_rgba(15,23,42,0.04)]">
        <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border-4 border-[#FEF3C7] shadow-md">
          <img
            src="/agents/dan.png"
            alt="Dan"
            className="h-full w-full object-cover object-[center_20%] scale-115"
          />
        </div>
        <h2 className="mt-5 font-display text-xl font-semibold text-[#0F172A]">
          All caught up for now
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 leading-relaxed">
          Once your channels and live agent chat are connected in Milestones 3B and 3C, every draft waiting for your okay and Dan&apos;s 7 AM summary will appear here.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dashboard/connect"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4]"
          >
            Connect Accounts
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/10 px-3.5 py-2 text-xs font-semibold text-[#047857]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            1-tap approval mode ready
          </span>
        </div>
      </div>
    </div>
  );
}
