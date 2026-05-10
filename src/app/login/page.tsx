import type { Metadata } from "next";

import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { ClerkAuthForm } from "@/components/auth/clerk-auth-form";

export const metadata: Metadata = {
  title: "Log In | Student Productivity OS",
  description: "Log in to your protected Student Productivity OS dashboard."
};

export default function LoginPage() {
  return (
    <AuthPageShell
      alternateAction="Create Account"
      alternateHref="/signup"
      alternateLabel="New to Student Productivity OS?"
      description="Sign in to continue managing courses, deadlines, notes, GPA, study sessions, and weekly plans."
      eyebrow="Academic Command Center"
      title="Welcome back to your academic workspace."
    >
      <ClerkAuthForm mode="login" />
    </AuthPageShell>
  );
}
