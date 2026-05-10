import { AuthFormSkeleton } from "@/components/auth/auth-feedback";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

export default function LoginLoading() {
  return (
    <AuthPageShell
      alternateAction="Create Account"
      alternateHref="/signup"
      alternateLabel="New to Student Productivity OS?"
      description="Log in to return to your protected academic command center and keep your semester planning in one calm place."
      eyebrow="Welcome back"
      title="Return to your student workspace."
    >
      <AuthFormSkeleton />
    </AuthPageShell>
  );
}
