import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { OnboardingForm } from "@/components/auth/onboarding-form";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Setup Business | Kairozi",
  description: "Finish setting up your Kairozi business workspace.",
};

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const metadata = (user.user_metadata || {}) as Record<string, unknown>;
  const existingBusiness =
    typeof metadata.business_name === "string"
      ? metadata.business_name.trim()
      : "";

  return (
    <AuthSplitLayout>
      <OnboardingForm
        email={user.email || ""}
        initialBusinessName={existingBusiness}
      />
    </AuthSplitLayout>
  );
}
