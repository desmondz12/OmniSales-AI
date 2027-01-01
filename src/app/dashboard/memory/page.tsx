import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Globe2, Tag, Volume2 } from "lucide-react";

const MEMORY_BLOCKS = [
  {
    icon: Tag,
    title: "Products & XAF Prices",
    desc: "Store your catalog, delivery fees by city (Douala, Yaounde, Buea, Bamenda), and stock notes.",
  },
  {
    icon: Volume2,
    title: "Brand Voice & Rules",
    desc: "Define how warm, direct, or formal your team should sound in every DM and post.",
  },
  {
    icon: Globe2,
    title: "English & French Replies",
    desc: "Tell Dan once how to greet customers and switch smoothly between English and French.",
  },
];

export default function DashboardMemoryPage() {
  return (
    <div className="mx-auto w-full max-w-[920px] px-4 sm:px-8 py-8 sm:py-10">
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-[0_6px_28px_rgba(15,23,42,0.04)]">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-3 py-1 text-xs font-semibold text-[#0071E3]">
              <BookOpen className="h-3.5 w-3.5" />
              Tell Dan Once · Milestone 3B
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
              Business Memory
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-500 leading-relaxed">
              Add your business context once and Dan automatically shares it with Watti, Isla, Fabi, Tikka, Xander, and Lynn so every reply stays accurate.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {MEMORY_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.title}
                className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#0071E3] shadow-2xs">
                  <Icon className="h-4 w-4" />
                </span>
                <h2 className="mt-3.5 font-display text-sm font-semibold text-[#0F172A]">
                  {block.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {block.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#10B981]/25 bg-[#10B981]/5 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Ready for Milestone 3B live editor
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Your live Supabase-backed Business Memory form and document uploader are next up in Milestone 3B.
              </p>
            </div>
          </div>
          <Link
            href="/dashboard?agent=dan"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4]"
          >
            Preview with Dan
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
