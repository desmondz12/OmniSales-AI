import { Suspense } from "react";
import { DashboardHome } from "@/components/dashboard/dashboard-home";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = user?.email || "";
  const emailPrefix = email.includes("@") ? email.split("@")[0] : "there";
  const metadata = (user?.user_metadata || {}) as Record<string, unknown>;
  const businessName =
    typeof metadata.business_name === "string" && metadata.business_name.trim()
      ? metadata.business_name.trim()
      : emailPrefix;

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[920px] p-8">
          <div className="h-10 w-64 mx-auto rounded-xl bg-slate-200/70 animate-pulse" />
        </div>
      }
    >
      <DashboardHome businessName={businessName} />
    </Suspense>
  );
}
