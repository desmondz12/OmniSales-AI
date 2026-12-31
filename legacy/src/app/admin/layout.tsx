import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/admin-shell";
import { isSuperAdminUser } from "@/lib/constants/app";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const demoRole = cookieStore.get("omnisales_role")?.value;

  // Check Supabase session
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthenticated = Boolean(user || demoRole);

  if (!isAuthenticated) {
    redirect("/login?redirectTo=/admin");
  }

  // Enforce admin-level access server-side
  if (!isSuperAdminUser(user, demoRole)) {
    redirect("/dashboard");
  }

  return <AdminShell>{children}</AdminShell>;
}
