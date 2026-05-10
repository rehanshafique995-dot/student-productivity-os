"use client";

import { AuthErrorPanel } from "@/components/auth/auth-feedback";
import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { Button } from "@/components/ui/button";

export default function LoginError({ reset }: { reset: () => void }) {
  return (
    <AuthPageShell
      alternateAction="Create Account"
      alternateHref="/signup"
      alternateLabel="New to Student Productivity OS?"
      description="Log in to return to your protected academic command center and keep your semester planning in one calm place."
      eyebrow="Welcome back"
      title="Return to your student workspace."
    >
      <AuthErrorPanel
        action={<Button onClick={reset}>Try Again</Button>}
        description="The login page could not finish loading. Try again to restart the auth flow."
        title="Login could not load"
      />
    </AuthPageShell>
  );
}
