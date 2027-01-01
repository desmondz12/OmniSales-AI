import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // Still return ok so the client clears UI state cleanly.
  }

  return NextResponse.json({ ok: true });
}
