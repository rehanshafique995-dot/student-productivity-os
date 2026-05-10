"use client";

import { ClerkFailed, ClerkLoaded, ClerkLoading, SignOutButton, useUser } from "@clerk/nextjs";

import { cn } from "@/lib/utils";

type UserMenuProps = {
  className?: string;
};

export function UserMenu({ className }: UserMenuProps) {
  return (
    <>
      <ClerkLoading>
        <div
          aria-label="Loading user menu"
          className={cn(
            "inline-flex items-center gap-3 rounded-[14px] border border-slate-200/80 bg-white/72 px-3 py-2 shadow-[0_18px_38px_-28px_rgba(15,23,42,0.34)] backdrop-blur-xl dark:border-white/[0.14] dark:bg-white/[0.06]",
            className
          )}
        >
          <span className="size-10 animate-pulse rounded-2xl bg-muted" />
          <span className="hidden min-w-32 flex-col gap-2 sm:flex">
            <span className="h-3 w-24 animate-pulse rounded-full bg-muted" />
            <span className="h-3 w-32 animate-pulse rounded-full bg-muted" />
          </span>
        </div>
      </ClerkLoading>
      <ClerkFailed>
        <div
          className={cn(
            "hidden rounded-[14px] border border-destructive/25 bg-white/72 px-3 py-2 text-sm font-semibold text-destructive backdrop-blur-xl dark:bg-white/[0.06] sm:inline-flex",
            className
          )}
        >
          Account unavailable
        </div>
      </ClerkFailed>
      <ClerkLoaded>
        <LoadedUserMenu className={className} />
      </ClerkLoaded>
    </>
  );
}

function LoadedUserMenu({ className }: UserMenuProps) {
  const { isSignedIn, user } = useUser();

  if (!isSignedIn || !user) {
    return null;
  }

  const email = user.primaryEmailAddress?.emailAddress ?? "Signed in";
  const displayName = user.fullName ?? user.firstName ?? email;
  const initials = getInitials(user.firstName, user.lastName, displayName);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-[14px] border border-slate-200/80 bg-white/72 px-2 py-2 shadow-[0_18px_38px_-28px_rgba(15,23,42,0.34)] backdrop-blur-xl dark:border-white/[0.14] dark:bg-white/[0.06]",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-3 px-1">
        {user.hasImage ? (
          <img
            alt=""
            className="size-10 shrink-0 rounded-2xl object-cover"
            src={user.imageUrl}
          />
        ) : (
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--primary),var(--purple-accent),#38BDF8)] text-sm font-semibold text-white shadow-[0_16px_30px_-22px_rgba(96,165,250,0.86)]">
            {initials}
          </span>
        )}
        <span className="hidden min-w-0 flex-col sm:flex">
          <span className="truncate text-sm font-semibold text-foreground">
            {displayName}
          </span>
          <span className="truncate text-xs text-muted-foreground">{email}</span>
        </span>
      </div>
      <SignOutButton redirectUrl="/login">
        <button
          aria-label="Log out"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-slate-200/80 bg-white/70 text-slate-500 transition-all duration-150 hover:-translate-y-0.5 hover:border-destructive/35 hover:bg-destructive/10 hover:text-destructive dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-[#94A3B8]"
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-5"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M9.25 5.75h-1.5a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h1.5M14.25 8.25 18 12m0 0-3.75 3.75M18 12H9.75"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </SignOutButton>
    </div>
  );
}

function getInitials(
  firstName: string | null | undefined,
  lastName: string | null | undefined,
  fallback: string
) {
  const initials = [firstName, lastName]
    .filter(Boolean)
    .map((name) => name?.[0])
    .join("");

  if (initials) {
    return initials.toUpperCase();
  }

  return fallback.slice(0, 2).toUpperCase();
}
