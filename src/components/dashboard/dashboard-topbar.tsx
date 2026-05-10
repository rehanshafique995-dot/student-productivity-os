"use client";

import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/core/theme-toggle";
import { UserMenu } from "@/components/dashboard/user-menu";
import { getDashboardPageMeta } from "@/lib/dashboard-navigation";

type DashboardTopbarProps = {
  onOpenMobileNav: () => void;
};

export function DashboardTopbar({ onOpenMobileNav }: DashboardTopbarProps) {
  const pathname = usePathname();
  const pageMeta = getDashboardPageMeta(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/72 shadow-[0_22px_80px_-70px_rgba(15,23,42,0.42)] backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#050816]/72 dark:shadow-[0_26px_120px_-82px_rgba(0,0,0,0.92)]">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Open sidebar navigation"
            className="inline-flex size-11 items-center justify-center rounded-[14px] border border-slate-200/80 bg-white/72 text-slate-950 shadow-[0_16px_34px_-28px_rgba(15,23,42,0.34)] backdrop-blur-xl transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-white dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1] lg:hidden"
            onClick={onOpenMobileNav}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4.75 7.5h14.5M4.75 12h14.5M4.75 16.5h10.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold tracking-[0.16em] text-blue-600 uppercase dark:text-[#93C5FD]">
              Protected Workspace
            </p>
            <div className="min-w-0">
              <h1 className="truncate font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {pageMeta.title}
              </h1>
              <p className="hidden truncate text-sm text-muted-foreground sm:block">
                {pageMeta.description}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="border-slate-200/80 bg-white/72 text-slate-900 shadow-[0_14px_34px_-28px_rgba(15,23,42,0.42)] hover:border-blue-400/50 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-[#60A5FA]/50 dark:hover:bg-white/[0.1]" />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
