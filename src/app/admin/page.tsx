import { redirect } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  Building2,
  Link2,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { AdminSignOutButton } from "@/components/admin/admin-signout-button";
import {
  APP_DOMAIN,
  APP_NAME,
  DASHBOARD_URL,
  isSuperAdminUser,
} from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const KPI_CARDS = [
  {
    label: "Workspaces",
    value: "Live",
    note: "Multi-tenant Supabase auth active",
    icon: Building2,
  },
  {
    label: "Connected Channels",
    value: "6",
    note: "WA, IG, FB, TikTok, X, LinkedIn slots",
    icon: Link2,
  },
  {
    label: "Active Agents",
    value: "7",
    note: "Dan + 6 platform specialists",
    icon: Activity,
  },
  {
    label: "XAF MRR",
    value: "0 XAF",
    note: "NotchPay billing wires in Milestone 3D",
    icon: Wallet,
  },
];

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirectTo=/admin");
  }

  if (!isSuperAdminUser(user)) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <header className="border-b border-white/10 bg-[#0F172A]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/brand/kairozi-icon.png"
              alt={APP_NAME}
              className="h-8 w-8 object-contain"
            />
            <div>
              <p className="font-display text-sm font-semibold text-white">
                {APP_NAME} Command Center
              </p>
              <p className="text-[11px] text-slate-400">admin.kairozi.com</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 text-xs font-medium text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {user.email}
            </span>
            <AdminSignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1160px] px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3]/15 px-3 py-1 text-xs font-semibold text-[#60A5FA]">
              Super Admin Access Only
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              System Overview
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Restricted exclusively to <strong className="text-white">{user.email}</strong>. Full tenant management and XAF subscription controls arrive in Milestone 3D.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={DASHBOARD_URL}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0071E3] px-5 text-xs font-semibold text-white hover:bg-[#0062C4] transition-colors"
            >
              Open Client Dashboard
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={APP_DOMAIN}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
            >
              View Main Site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-white/10 bg-[#162033] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    {card.label}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0071E3]/15 text-[#60A5FA]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 font-display text-2xl font-bold text-white">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.note}</p>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
