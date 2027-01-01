import { redirect } from "next/navigation";
import { KnowledgeClient } from "@/components/memory/knowledge-client";
import { createClient } from "@/lib/supabase/server";
import { computeProfileCompletion } from "@/lib/workspace/types";
import {
  ensureUserWorkspace,
  getBusinessMemory,
} from "@/lib/workspace/workspace-service";

export const dynamic = "force-dynamic";

export default async function DashboardMemoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const workspace = await ensureUserWorkspace(user);
  const memory = await getBusinessMemory(workspace.id, workspace.name);
  const completion = computeProfileCompletion(memory);

  return (
    <KnowledgeClient initialMemory={memory} initialCompletion={completion} />
  );
}
