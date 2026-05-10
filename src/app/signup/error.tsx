"use client";

import { AuthErrorPanel } from "@/components/auth/auth-feedback";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { Button } from "@/components/ui/button";

export default function SignupError({ reset }: { reset: () => void }) {
  return (
    <AuthPageShell
      alternateAction="Log In"
      alternateHref="/login"
      alternateLabel="Already have an account?"
      description="Create an account to keep your dashboard protected and prepare a student profile for the semester workflows coming next."
      eyebrow="Create your account"
      title="Start with a protected academic home base."
    >
      <AuthErrorPanel
        action={<Button onClick={reset}>Try Again</Button>}
        description="The signup page could not finish loading. Try again to restart the auth flow."
        title="Signup could not load"
      />
    </AuthPageShell>
  );
}
