"use client";

import dynamic from "next/dynamic";

import { AuthFormSkeleton } from "@/components/auth/auth-feedback";
import type { ClerkAuthMode } from "@/components/auth/clerk-hosted-auth-form";

type ClerkAuthFormProps = {
  mode: ClerkAuthMode;
};

const ClientOnlyClerkAuthForm = dynamic(
  () =>
    import("@/components/auth/clerk-hosted-auth-form").then(
      (module) => module.ClerkHostedAuthForm
    ),
  {
    loading: () => <AuthFormSkeleton />,
    ssr: false
  }
);

export function ClerkAuthForm({ mode }: ClerkAuthFormProps) {
  return <ClientOnlyClerkAuthForm mode={mode} />;
}
