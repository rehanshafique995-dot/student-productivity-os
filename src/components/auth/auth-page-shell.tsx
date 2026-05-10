import Link from "next/link";
import * as React from "react";

import { AppLogo } from "@/components/core/app-logo";
import { ResponsiveContainer } from "@/components/core/responsive-container";
import { ThemeToggle } from "@/components/core/theme-toggle";
import { cn } from "@/lib/utils";

type AuthPageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  alternateHref: string;
  alternateLabel: string;
  alternateAction: string;
  children: React.ReactNode;
};

const authHighlights = [
  { label: "Protected workspace", tone: "blue" },
  { label: "Google sign-in", tone: "violet" },
  { label: "Real student analytics", tone: "cyan" }
] as const;

const previewStats = [
  { label: "Courses", value: "Synced", tone: "blue" },
  { label: "Tasks", value: "Tracked", tone: "violet" },
  { label: "GPA", value: "Weighted", tone: "cyan" }
] as const;

const toneClasses = {
  blue: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]",
  violet:
    "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-[#DDD6FE]",
  cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-[#BAE6FD]"
} as const;

const toneTextClasses = {
  blue: "text-blue-600 dark:text-[#BFDBFE]",
  violet: "text-violet-600 dark:text-[#DDD6FE]",
  cyan: "text-cyan-600 dark:text-[#BAE6FD]"
} as const;

export function AuthPageShell({
  eyebrow,
  title,
  description,
  alternateHref,
  alternateLabel,
  alternateAction,
  children
}: AuthPageShellProps) {
  return (
    <main className="auth-page-shell relative isolate min-h-screen overflow-hidden bg-[#F8FAFC] text-slate-950 dark:bg-[#050816] dark:text-[#F8FAFC]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#F8FAFC_0%,#EEF4FF_48%,#F8FAFC_100%)] dark:bg-[linear-gradient(180deg,#050816_0%,#07111F_44%,#020617_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-22rem] -z-10 h-[46rem] w-[86rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_28%_32%,rgba(96,165,250,0.22),transparent_30%),radial-gradient(circle_at_58%_26%,rgba(139,92,246,0.26),transparent_30%),radial-gradient(circle_at_78%_58%,rgba(56,189,248,0.16),transparent_26%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(148,163,184,0.42)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.42)_1px,transparent_1px)] [background-size:72px_72px]" />

      <ResponsiveContainer className="flex min-h-screen flex-col py-5 sm:py-6" size="wide">
        <header className="flex items-center justify-between gap-4 rounded-[24px] border border-slate-200/70 bg-white/72 px-4 py-3 shadow-[0_22px_80px_-60px_rgba(15,23,42,0.46)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-white/[0.055] dark:shadow-[0_26px_120px_-72px_rgba(0,0,0,0.92)]">
          <AppLogo className="sm:hidden" compact href="/" />
          <AppLogo className="hidden sm:inline-flex" href="/" />
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle className="border-slate-200/80 bg-white/72 text-slate-900 shadow-[0_14px_34px_-28px_rgba(15,23,42,0.42)] hover:border-blue-400/50 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-[#60A5FA]/50 dark:hover:bg-white/[0.1]" />
            <Link
              className="inline-flex h-11 items-center justify-center rounded-[14px] border border-slate-200/80 bg-white/72 px-4 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.36)] backdrop-blur-xl transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-white dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#050816]"
              href={alternateHref}
            >
              {alternateAction}
            </Link>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[minmax(0,0.98fr)_minmax(23rem,0.82fr)] lg:gap-14">
          <section className="auth-panel-enter max-w-3xl space-y-8">
            <div className="space-y-6">
              <span className="inline-flex w-fit items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-blue-700 shadow-[0_18px_38px_-30px_rgba(37,99,235,0.74)] backdrop-blur-xl uppercase dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-[#BFDBFE]">
                <span className="mr-2 size-1.5 rounded-full bg-[#38BDF8]" />
                {eyebrow}
              </span>
              <div className="space-y-4">
                <p className="text-sm font-semibold tracking-[0.18em] text-slate-500 uppercase dark:text-[#94A3B8]">
                  Student Productivity OS
                </p>
                <h1 className="max-w-3xl font-heading text-[2.65rem] font-semibold leading-[1.06] tracking-[-0.055em] text-slate-950 dark:text-[#F8FAFC] sm:text-[3.5rem]">
                  {title}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-[#CBD5E1] sm:text-lg">
                  {description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {authHighlights.map((item) => (
                <span
                  className={cn(
                    "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold tracking-[0.1em] uppercase backdrop-blur-xl",
                    toneClasses[item.tone]
                  )}
                  key={item.label}
                >
                  {item.label}
                </span>
              ))}
            </div>

            <div className="hidden rounded-[28px] border border-slate-200/70 bg-white/72 p-5 shadow-[0_32px_90px_-58px_rgba(15,23,42,0.46)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-white/[0.06] dark:shadow-[0_42px_140px_-74px_rgba(0,0,0,0.96)] sm:block">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-blue-600 uppercase dark:text-[#93C5FD]">
                    Private dashboard
                  </p>
                  <p className="mt-1 font-heading text-xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                    Pick up where you left off.
                  </p>
                </div>
                <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-[#BFDBFE]">
                  Protected
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {previewStats.map((stat) => (
                  <div
                    className="min-w-0 rounded-[18px] bg-white/54 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.58)] dark:bg-white/[0.055] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    key={stat.label}
                  >
                    <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-[#94A3B8]">
                      {stat.label}
                    </p>
                    <p className={cn("mt-2 text-sm font-semibold", toneTextClasses[stat.tone])}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="auth-card-enter mx-auto w-full max-w-[34.5rem] min-w-0">
            <div className="mb-4 text-center text-sm text-slate-600 dark:text-[#CBD5E1] sm:hidden">
              {alternateLabel}{" "}
              <Link className="font-semibold text-blue-600 dark:text-[#93C5FD]" href={alternateHref}>
                {alternateAction}
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-[30px] border border-slate-200/80 bg-white/82 p-4 shadow-[0_32px_90px_-58px_rgba(15,23,42,0.46)] backdrop-blur-2xl dark:border-white/[0.16] dark:bg-slate-950/56 dark:shadow-[0_42px_140px_-74px_rgba(0,0,0,0.96)] sm:p-5">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-28 rounded-full bg-[linear-gradient(90deg,rgba(96,165,250,0.18),rgba(139,92,246,0.2),rgba(56,189,248,0.12))] blur-3xl" />
              <div className="auth-clerk-frame relative">
                {children}
              </div>
            </div>
            <p className="mt-5 hidden text-center text-sm text-slate-600 dark:text-[#CBD5E1] sm:block">
              {alternateLabel}{" "}
              <Link className="font-semibold text-blue-600 hover:text-blue-500 dark:text-[#93C5FD] dark:hover:text-[#BFDBFE]" href={alternateHref}>
                {alternateAction}
              </Link>
            </p>
          </section>
        </div>
      </ResponsiveContainer>
    </main>
  );
}
