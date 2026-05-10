"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { AppLogo } from "@/components/core/app-logo";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";

type DashboardShellProps = {
  children: React.ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#F8FAFC] text-[#0F172A] dark:bg-[#050816] dark:text-[#F8FAFC] lg:pl-72">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(180deg,#F8FAFC_0%,#EEF4FF_48%,#F8FAFC_100%)] dark:bg-[linear-gradient(180deg,#050816_0%,#07111F_44%,#020617_100%)]" />
      <div className="pointer-events-none fixed left-1/2 top-[-24rem] -z-10 h-[46rem] w-[86rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_28%_32%,rgba(96,165,250,0.2),transparent_30%),radial-gradient(circle_at_58%_26%,rgba(139,92,246,0.22),transparent_30%),radial-gradient(circle_at_78%_58%,rgba(56,189,248,0.14),transparent_26%)] blur-3xl" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(148,163,184,0.42)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.42)_1px,transparent_1px)] [background-size:72px_72px]" />

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 overflow-hidden border-r border-white/[0.1] bg-[linear-gradient(180deg,#0F172A_0%,#111C3F_54%,#2E1065_100%)] shadow-[0_28px_90px_-62px_rgba(0,0,0,0.92)] lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_30%_0%,rgba(96,165,250,0.22),transparent_50%),radial-gradient(circle_at_80%_18%,rgba(139,92,246,0.2),transparent_45%)]" />
        <div className="relative flex min-h-0 flex-1 flex-col px-5 pb-5 pt-6">
          <div className="shrink-0 px-2">
            <AppLogo href="/dashboard" tone="inverse" />
          </div>
          <div className="mt-8 min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-color:rgba(203,213,225,0.45)_transparent] [scrollbar-width:thin]">
            <SidebarNav />
          </div>
          <div className="mt-5 shrink-0 rounded-[22px] border border-white/[0.14] bg-white/[0.08] p-4 text-[#F8FAFC] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.66)] backdrop-blur-xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#BFDBFE]">
              Semester Focus
            </p>
            <p className="mt-3 font-heading text-lg font-semibold text-[#F8FAFC] drop-shadow-sm">
              Stay calm. Stay consistent.
            </p>
            <p className="mt-2 text-sm leading-6 text-[#E2E8F0]">
              Your protected workspace keeps courses, tasks, notes, and planning in one place.
            </p>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {isMobileNavOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 lg:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <button
              aria-label="Close sidebar navigation"
              className="absolute inset-0 bg-foreground/28 backdrop-blur-sm"
              onClick={() => setIsMobileNavOpen(false)}
              type="button"
            />
            <motion.aside
              animate={{ x: 0 }}
              className="relative z-10 flex h-full w-[88vw] max-w-[21rem] flex-col border-r border-white/[0.1] bg-[linear-gradient(180deg,#0F172A_0%,#111C3F_54%,#2E1065_100%)] px-5 pb-5 pt-6 text-white shadow-[0_24px_70px_-30px_rgba(0,0,0,0.72)]"
              exit={{ x: "-100%" }}
              initial={{ x: "-100%" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="flex shrink-0 items-start justify-between gap-4">
                <AppLogo href="/dashboard" tone="inverse" />
                <button
                  aria-label="Close sidebar"
                  className="inline-flex size-10 items-center justify-center rounded-[14px] border border-white/10 bg-white/6 text-white/82 transition-all duration-150 hover:bg-white/10"
                  onClick={() => setIsMobileNavOpen(false)}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="size-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m6.75 6.75 10.5 10.5M17.25 6.75 6.75 17.25"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                </button>
              </div>
              <div className="mt-8 min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-color:rgba(203,213,225,0.45)_transparent] [scrollbar-width:thin]">
                <SidebarNav onNavigate={() => setIsMobileNavOpen(false)} />
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex min-h-screen flex-col">
        <DashboardTopbar onOpenMobileNav={() => setIsMobileNavOpen(true)} />
        <main className="flex-1 px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[96rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}
