import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthSplitLayout } from "@/components/auth/auth-split-layout";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In | Kairozi",
  description: "Sign in to your Kairozi AI crew dashboard.",
};

export default function LoginPage() {
  return (
    <AuthSplitLayout>
      <Suspense fallback={<div className="h-80 animate-pulse rounded-2xl bg-[#F8FAFC]" />}>
        <LoginForm />
      </Suspense>
    </AuthSplitLayout>
  );
}
