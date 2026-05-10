"use client";

import {
  ClerkFailed,
  ClerkLoaded,
  ClerkLoading,
  SignIn,
  SignUp
} from "@clerk/nextjs";

import { AuthErrorPanel, AuthFormSkeleton } from "@/components/auth/auth-feedback";

export type ClerkAuthMode = "login" | "signup";

type ClerkHostedAuthFormProps = {
  mode: ClerkAuthMode;
};

const authAppearance = {
  variables: {
    borderRadius: "18px",
    colorBackground: "transparent",
    colorDanger: "var(--destructive)",
    colorInputBackground: "var(--background)",
    colorInputText: "var(--foreground)",
    colorPrimary: "var(--primary)",
    colorText: "var(--foreground)",
    colorTextSecondary: "var(--muted-foreground)",
    fontFamily: "var(--font-body-stack)"
  },
  elements: {
    card: "w-full !max-w-none !border-0 !bg-transparent !shadow-none",
    cardBox: "w-full !max-w-none !border-0 !bg-transparent !shadow-none",
    dividerLine: "bg-slate-200 dark:bg-white/[0.12]",
    dividerText: "text-slate-500 dark:text-[#94A3B8]",
    footerActionLink:
      "font-semibold text-blue-600 transition-colors hover:text-blue-500 dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]",
    formButtonPrimary:
      "h-12 w-full rounded-[14px] bg-[linear-gradient(135deg,#2563EB_0%,#60A5FA_45%,#8B5CF6_100%)] font-semibold !text-white shadow-[0_24px_48px_-24px_rgba(96,165,250,0.82)] transition-all hover:-translate-y-0.5 hover:shadow-[0_28px_64px_-24px_rgba(139,92,246,0.58)] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#07111F]",
    form: "w-full",
    formField: "w-full",
    formFieldLabel:
      "text-sm font-semibold text-slate-700 dark:text-[#CBD5E1]",
    formFieldInput:
      "h-12 w-full rounded-[14px] border border-slate-200/80 bg-white/82 text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] transition-colors focus:border-blue-500 focus:ring-[#2563EB] dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F8FAFC] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]",
    formFieldInputShowPasswordButton:
      "text-slate-500 hover:text-slate-950 dark:text-[#94A3B8] dark:hover:text-white",
    formHeaderTitle:
      "font-heading text-2xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]",
    formHeaderSubtitle: "text-slate-600 dark:text-[#CBD5E1]",
    headerSubtitle: "text-slate-600 dark:text-[#CBD5E1]",
    headerTitle:
      "font-heading text-2xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]",
    identityPreviewText: "text-slate-950 dark:text-[#F8FAFC]",
    identityPreviewEditButton:
      "text-blue-600 hover:text-blue-500 dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]",
    main: "w-full gap-5",
    rootBox: "w-full !max-w-none",
    socialButtonsBlockButton:
      "h-12 w-full rounded-[14px] border border-slate-200/80 bg-white/78 text-slate-950 shadow-[0_16px_44px_-38px_rgba(15,23,42,0.4)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1]",
    socialButtonsBlockButtonText: "font-semibold",
    footer:
      "w-full rounded-[22px] border border-slate-200/70 bg-slate-50/80 text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] dark:border-white/[0.1] dark:bg-white/[0.045] dark:text-[#CBD5E1]"
  }
} as const;

export function ClerkHostedAuthForm({ mode }: ClerkHostedAuthFormProps) {
  return (
    <>
      <ClerkLoading>
        <AuthFormSkeleton />
      </ClerkLoading>
      <ClerkFailed>
        <AuthErrorPanel />
      </ClerkFailed>
      <ClerkLoaded>
        {mode === "login" ? (
          <SignIn
            appearance={authAppearance}
            fallbackRedirectUrl="/dashboard"
            forceRedirectUrl="/dashboard"
            oauthFlow="redirect"
            routing="hash"
            signUpUrl="/signup"
          />
        ) : (
          <SignUp
            appearance={authAppearance}
            fallbackRedirectUrl="/dashboard"
            forceRedirectUrl="/dashboard"
            oauthFlow="redirect"
            routing="hash"
            signInUrl="/login"
          />
        )}
      </ClerkLoaded>
    </>
  );
}
