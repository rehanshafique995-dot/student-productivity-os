import type { Metadata } from "next";

import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { ClerkAuthForm } from "@/components/auth/clerk-auth-form";

export const metadata: Metadata = {
  title: "Sign Up | Student Productivity OS",
  description: "Create your Student Productivity OS account."
};

export default function SignupPage() {
  return (
    <AuthPageShell
      alternateAction="Log In"
      alternateHref="/login"
      alternateLabel="Already have an account?"
      description="Create an account with Google or email and password so your student dashboard stays protected."
      eyebrow="Create your account"
      title="Start with a protected academic home base."
    >
      <ClerkAuthForm mode="signup" />
    </AuthPageShell>
  );
}
