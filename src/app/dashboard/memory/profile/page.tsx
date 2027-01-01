import { redirect } from "next/navigation";
import { BusinessProfileClient } from "@/components/memory/business-profile-client";
import { createClient } from "@/lib/supabase/server";
import {
  ensureUserWorkspace,
  getBusinessMemory,
} from "@/lib/workspace/workspace-service";

export const dynamic = "force-dynamic";

export default async function BusinessProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const workspace = await ensureUserWorkspace(user);
  const memory = await getBusinessMemory(workspace.id, workspace.name);

  return <BusinessProfileClient initialProfile={memory.profile} />;
}
