import { AuthFormSkeleton } from "@/components/auth/auth-feedback";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

export default function SignupLoading() {
  return (
    <AuthPageShell
      alternateAction="Log In"
      alternateHref="/login"
      alternateLabel="Already have an account?"
      description="Create an account to keep your dashboard protected and prepare a student profile for the semester workflows coming next."
      eyebrow="Create your account"
      title="Start with a protected academic home base."
    >
      <AuthFormSkeleton />
    </AuthPageShell>
  );
}
