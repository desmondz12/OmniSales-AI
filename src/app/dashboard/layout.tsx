import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { isSuperAdminUser } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const email = user.email || "";
  const emailPrefix = email.includes("@") ? email.split("@")[0] : "Owner";
  const metadata = (user.user_metadata || {}) as Record<string, unknown>;
  const isAdmin = isSuperAdminUser(user);
  const rawBusiness =
    typeof metadata.business_name === "string" && metadata.business_name.trim()
      ? metadata.business_name.trim()
      : "";

  if (!rawBusiness && !isAdmin) {
    redirect("/onboarding");
  }

  const businessName = rawBusiness || emailPrefix;
  const rawDisplay =
    typeof metadata.full_name === "string" && metadata.full_name.trim()
      ? metadata.full_name.trim()
      : typeof metadata.name === "string" && metadata.name.trim()
        ? metadata.name.trim()
        : businessName;

  return (
    <DashboardShell
      user={{
        email,
        displayName: rawDisplay,
        businessName,
        isAdmin,
      }}
    >
      {children}
    </DashboardShell>
  );
}
