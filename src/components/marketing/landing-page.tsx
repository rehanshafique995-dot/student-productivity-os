"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

import { AppLogo } from "@/components/core/app-logo";
import { ResponsiveContainer } from "@/components/core/responsive-container";
import { ThemeToggle } from "@/components/core/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const featureCards = [
  {
    title: "Courses",
    accent: "blue",
    description:
      "Create semester courses with codes, instructors, credits, color labels, and detail pages."
  },
  {
    title: "Assignments",
    accent: "violet",
    description:
      "Track due dates, priority, status, optional course links, completion, and overdue work."
  },
  {
    title: "Deadlines",
    accent: "cyan",
    description:
      "See assignment due dates alongside manual quizzes, exams, projects, and personal dates."
  },
  {
    title: "Notes",
    accent: "blue",
    description:
      "Write course-linked notes with tags, search, filters, pinning, and a focused editor."
  },
  {
    title: "GPA",
    accent: "violet",
    description:
      "Log semester course entries and calculate weighted semester and cumulative GPA."
  },
  {
    title: "Study Sessions",
    accent: "cyan",
    description:
      "Manually log study time, focus ratings, and notes with weekly charts by day and course."
  },
  {
    title: "Weekly Planner",
    accent: "amber",
    description:
      "Plan Monday to Sunday with course or assignment links and simple completion tracking."
  },
  {
    title: "Analytics",
    accent: "blue",
    description:
      "Review real dashboard summaries for workload, upcoming pressure, study time, and GPA trends."
  }
] as const;

const workflowSteps = [
  {
    step: "01",
    title: "Set the semester foundation",
    description:
      "Add courses first so assignments, notes, study sessions, and planner items can share academic context."
  },
  {
    step: "02",
    title: "Capture the workload",
    description:
      "Add assignments and manual deadlines before they become invisible pressure."
  },
  {
    step: "03",
    title: "Turn work into a week",
    description:
      "Use the weekly planner and study-session log to translate intention into concrete blocks."
  },
  {
    step: "04",
    title: "Review what is changing",
    description:
      "Use dashboard analytics and GPA tracking to see what needs attention next."
  }
] as const;

const heroMetrics = [
  {
    label: "Built Modules",
    value: "8 focused workflows",
    description: "Courses, tasks, notes, GPA, and study rhythm.",
    tone: "blue"
  },
  {
    label: "Data Model",
    value: "User-scoped records",
    description: "Private academic data mapped to each student.",
    tone: "violet"
  },
  {
    label: "Interface",
    value: "Responsive workspace",
    description: "Desktop-first dashboard with mobile-safe layouts.",
    tone: "cyan"
  }
] as const;

const previewStats = [
  { label: "Courses", value: "Live count", tone: "blue" },
  { label: "Tasks", value: "By status", tone: "violet" },
  { label: "Study", value: "This week", tone: "cyan" },
  { label: "GPA", value: "Weighted", tone: "amber" }
] as const;

const previewSidebarRoutes = [
  { label: "Overview", meta: "Command center", tone: "blue" },
  { label: "Courses", meta: "Semester classes", tone: "cyan" },
  { label: "Tasks", meta: "Assignments", tone: "violet" },
  { label: "Deadlines", meta: "Upcoming dates", tone: "amber" },
  { label: "Notes", meta: "Pinned knowledge", tone: "blue" },
  { label: "GPA", meta: "Grade trend", tone: "violet" },
  { label: "Study", meta: "Focus log", tone: "cyan" },
  { label: "Weekly Plan", meta: "Mon-Sun rhythm", tone: "amber" }
] as const;

const glassPanel =
  "border border-slate-200/70 bg-white/76 shadow-[0_28px_80px_-56px_rgba(15,23,42,0.42)] backdrop-blur-xl dark:border-white/[0.14] dark:bg-white/[0.06] dark:shadow-[0_34px_120px_-68px_rgba(0,0,0,0.92)]";

const glassPanelStrong =
  "border border-slate-200/80 bg-white/88 shadow-[0_32px_90px_-58px_rgba(15,23,42,0.46)] backdrop-blur-2xl dark:border-white/[0.16] dark:bg-slate-950/50 dark:shadow-[0_42px_140px_-74px_rgba(0,0,0,0.96)]";

const accentClasses = {
  blue: {
    text: "text-blue-500 dark:text-[#60A5FA]",
    icon: "border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-[#60A5FA]",
    chip: "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]",
    dot: "bg-blue-500 dark:bg-[#60A5FA]",
    glow: "from-blue-500/18 dark:from-[#60A5FA]/20"
  },
  violet: {
    text: "text-violet-500 dark:text-[#8B5CF6]",
    icon: "border-violet-500/20 bg-violet-500/10 text-violet-500 dark:text-[#A78BFA]",
    chip: "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-[#DDD6FE]",
    dot: "bg-violet-500 dark:bg-[#8B5CF6]",
    glow: "from-violet-500/18 dark:from-[#8B5CF6]/24"
  },
  cyan: {
    text: "text-cyan-500 dark:text-[#38BDF8]",
    icon: "border-cyan-500/20 bg-cyan-500/10 text-cyan-500 dark:text-[#38BDF8]",
    chip: "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-[#BAE6FD]",
    dot: "bg-cyan-500 dark:bg-[#38BDF8]",
    glow: "from-cyan-500/18 dark:from-[#38BDF8]/20"
  },
  amber: {
    text: "text-amber-500 dark:text-[#F59E0B]",
    icon: "border-amber-500/20 bg-amber-500/10 text-amber-500 dark:text-[#F59E0B]",
    chip: "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-[#FDE68A]",
    dot: "bg-amber-500 dark:bg-[#F59E0B]",
    glow: "from-amber-500/18 dark:from-[#F59E0B]/18"
  }
} as const;

export function LandingPage() {
  return (
    <main className="landing-page-shell relative isolate min-h-screen overflow-x-hidden bg-[#F8FAFC] pb-16 text-[#0F172A] dark:bg-[#050816] dark:text-[#F8FAFC] sm:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#F8FAFC_0%,#EEF4FF_46%,#F8FAFC_100%)] dark:bg-[linear-gradient(180deg,#050816_0%,#07111F_42%,#050816_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-19rem] -z-10 h-[44rem] w-[86rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_28%_32%,rgba(96,165,250,0.22),transparent_30%),radial-gradient(circle_at_58%_26%,rgba(139,92,246,0.28),transparent_30%),radial-gradient(circle_at_78%_58%,rgba(56,189,248,0.18),transparent_26%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-[44rem] -z-10 h-[32rem] bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,0.12),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(139,92,246,0.16),transparent_30%)] dark:opacity-100" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(148,163,184,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.4)_1px,transparent_1px)] [background-size:72px_72px]" />
      <Navbar />
      <HeroSection />
      <DashboardPreviewSection />
      <FeatureGridSection />
      <WorkflowSection />
      <CallToActionSection />
      <Footer />
      <BackToTopButton />
    </main>
  );
}

function Navbar() {
  return (
    <header className="sticky top-3 z-40 mx-auto w-[min(100%-1rem,96rem)] rounded-[24px] border border-slate-200/70 bg-white/72 shadow-[0_22px_80px_-60px_rgba(15,23,42,0.46)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-white/[0.055] dark:shadow-[0_26px_120px_-72px_rgba(0,0,0,0.92)]">
      <ResponsiveContainer
        className="flex min-h-[4.6rem] items-center justify-between gap-4 px-4 sm:px-5"
        size="wide"
      >
        <div className="rounded-2xl">
          <AppLogo className="sm:hidden" compact href="/" />
          <AppLogo className="hidden sm:inline-flex" href="/" />
        </div>
        <nav className="hidden items-center rounded-full border border-slate-200/70 bg-white/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.055] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] lg:flex">
          <NavAnchor href="#preview">Preview</NavAnchor>
          <NavAnchor href="#features">Features</NavAnchor>
          <NavAnchor href="#workflow">Workflow</NavAnchor>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle className="border-slate-200/80 bg-white/72 text-slate-900 shadow-[0_14px_34px_-28px_rgba(15,23,42,0.42)] hover:border-blue-400/50 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-[#60A5FA]/50 dark:hover:bg-white/[0.1]" />
          <ActionLink className="hidden sm:inline-flex" href="/login" variant="ghost">
            Log In
          </ActionLink>
          <ActionLink href="/signup">Start Free</ActionLink>
        </div>
      </ResponsiveContainer>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-14 sm:pt-18 lg:pt-22">
      <ResponsiveContainer size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[0.96fr_1.04fr] lg:gap-14">
          <Reveal className="space-y-8">
            <div className="space-y-6">
              <Badge>Industrial academic workspace</Badge>
              <div className="space-y-5">
                <h1 className="max-w-4xl font-heading text-[2.7rem] font-semibold leading-[1.06] tracking-[-0.055em] text-slate-950 dark:text-[#F8FAFC] sm:text-[3.65rem] lg:text-[4.65rem]">
                  A premium command center for the entire semester.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-[#CBD5E1] sm:text-lg">
                  Student Productivity OS brings courses, assignments,
                  deadlines, notes, GPA, study sessions, and weekly planning
                  into one protected dashboard with real progress analytics.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ActionLink href="/signup" size="lg">
                Create Account
              </ActionLink>
              <ActionLink href="/dashboard" size="lg" variant="outline">
                Open Dashboard
              </ActionLink>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroMetrics.map((metric) => (
                <HeroMetric key={metric.label} {...metric} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <DashboardPreviewMockup />
          </Reveal>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

function DashboardPreviewSection() {
  return (
    <section className="scroll-mt-28 py-20 sm:py-24" id="preview">
      <ResponsiveContainer size="wide">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-12">
          <Reveal>
            <div className="relative border-l border-blue-500/25 pl-5 dark:border-[#60A5FA]/30">
              <SectionIntro
                eyebrow="Dashboard Preview"
                title="A private analytics dashboard designed around real student work."
                description="The preview is illustrative, but every module shown is implemented: courses, assignments, deadlines, notes, GPA, study sessions, weekly planner, settings, and dashboard analytics."
              />
            </div>
            <div className="mt-7 space-y-4">
              <ChecklistItem>Protected routes and user-scoped records</ChecklistItem>
              <ChecklistItem>Real summary cards, upcoming work, and charts</ChecklistItem>
              <ChecklistItem>Responsive layouts for desktop planning and mobile check-ins</ChecklistItem>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className={cn("relative overflow-hidden p-3 sm:p-4", glassPanelStrong)}>
              <div className="pointer-events-none absolute inset-x-8 top-0 h-32 rounded-full bg-[linear-gradient(90deg,rgba(96,165,250,0.18),rgba(139,92,246,0.2),rgba(56,189,248,0.12))] blur-3xl" />
              <DashboardCanvas />
            </Card>
          </Reveal>
        </div>
      </ResponsiveContainer>
    </section>
  );
}

function FeatureGridSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="scroll-mt-28 py-20 sm:py-24" id="features">
      <ResponsiveContainer size="wide">
        <Reveal>
          <SectionIntro
            centered
            eyebrow="Feature Grid"
            title="A complete student productivity slice, not a generic task list."
            description="Each card maps to a working dashboard route. No AI claims, no testimonials, and no unsupported enterprise extras."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => {
            const accent = accentClasses[feature.accent];

            return (
              <Reveal delay={0.035 * index} key={feature.title}>
                <motion.div
                  className="h-full"
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                >
                  <Card
                    className={cn(
                      "group relative h-full overflow-hidden rounded-[22px] p-px transition-all duration-200 hover:border-blue-400/30 dark:hover:border-[#60A5FA]/35",
                      glassPanel
                    )}
                  >
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-x-6 top-0 h-24 bg-gradient-to-b to-transparent opacity-0 blur-2xl transition-opacity duration-200 group-hover:opacity-100",
                        accent.glow
                      )}
                    />
                    <div className="relative h-full rounded-[21px] bg-white/52 p-6 dark:bg-slate-950/28">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            "flex size-12 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                            accent.icon
                          )}
                        >
                          <FeatureIcon />
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.12em] uppercase",
                            accent.chip
                          )}
                        >
                          Live
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-[#CBD5E1]">
                        {feature.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section className="scroll-mt-28 py-20 sm:py-24" id="workflow">
      <ResponsiveContainer size="wide">
        <Reveal>
          <SectionIntro
            centered
            eyebrow="Student Workflow"
            title="From semester setup to weekly review, the app follows a real study rhythm."
            description="The workflow stays intentionally simple: organize the semester, capture the workload, plan the week, then review progress."
          />
        </Reveal>

        <div className="relative mt-10 grid gap-5 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-blue-400/35 to-transparent lg:block" />
          {workflowSteps.map((step, index) => (
            <Reveal delay={0.05 * index} key={step.step}>
              <Card className={cn("relative h-full rounded-[22px] p-6", glassPanel)}>
                <span className="mb-5 inline-flex h-11 min-w-11 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 px-3 font-mono text-sm font-semibold tracking-[0.16em] text-blue-600 dark:border-[#60A5FA]/25 dark:bg-[#60A5FA]/10 dark:text-[#93C5FD]">
                  {step.step}
                </span>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-[#CBD5E1]">
                  {step.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </ResponsiveContainer>
    </section>
  );
}

function CallToActionSection() {
  return (
    <section className="py-20 sm:py-24">
      <ResponsiveContainer size="wide">
        <Reveal>
          <Card className="relative overflow-hidden rounded-[28px] border border-white/[0.14] bg-[linear-gradient(135deg,#050816_0%,#07111F_42%,#1E1B4B_100%)] text-white shadow-[0_44px_140px_-66px_rgba(0,0,0,0.96)]">
            <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#60A5FA]/22 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#8B5CF6]/26 blur-3xl" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/10 blur-3xl" />
            <CardContent className="relative px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
              <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
                <div className="space-y-4">
                  <span className="inline-flex items-center rounded-full border border-white/14 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-[#CBD5E1] uppercase">
                    Portfolio-grade SaaS MVP
                  </span>
                  <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-[-0.04em] text-white sm:text-[2.6rem]">
                    Give the semester one place to breathe.
                  </h2>
                  <p className="max-w-2xl text-base leading-8 text-[#CBD5E1]">
                    Start with courses, add the work, plan the week, and let the
                    dashboard summarize what matters next.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                  <ActionLink className="min-w-[12.5rem]" href="/signup" size="lg" variant="light">
                    Create Account
                  </ActionLink>
                  <ActionLink className="min-w-[7.5rem]" href="/login" size="lg" variant="light-outline">
                    Log In
                  </ActionLink>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </ResponsiveContainer>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 pt-10 dark:border-white/[0.1]">
      <ResponsiveContainer size="wide">
        <div className="grid gap-8 pb-10 md:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <AppLogo href="/" />
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-[#CBD5E1]">
              Student Productivity OS organizes courses, assignments,
              deadlines, notes, GPA, study sessions, weekly plans, and overview
              analytics in one focused student workspace.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                Explore
              </p>
              <FooterLink href="#preview">Preview</FooterLink>
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#workflow">Workflow</FooterLink>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                Product
              </p>
              <FooterLink href="/signup">Create Account</FooterLink>
              <FooterLink href="/login">Log In</FooterLink>
              <FooterLink href="/dashboard">Dashboard</FooterLink>
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </footer>
  );
}

function DashboardPreviewMockup() {
  return (
    <Card className={cn("relative overflow-hidden rounded-[28px] p-3 sm:p-4", glassPanelStrong)}>
      <div className="pointer-events-none absolute inset-x-10 top-0 h-32 bg-[linear-gradient(90deg,rgba(96,165,250,0.18),rgba(139,92,246,0.22),rgba(56,189,248,0.12))] blur-3xl" />
      <div className="relative rounded-[26px] bg-white/62 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] ring-1 ring-slate-200/45 backdrop-blur-xl dark:bg-[#07111F]/64 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:ring-white/[0.08] sm:p-4">
        <div className="grid min-w-0 gap-3 xl:grid-cols-[12.75rem_minmax(0,1fr)]">
          <PreviewSidebar compact />

          <div className="min-w-0 space-y-3">
            <div className="rounded-[22px] bg-white/84 px-4 py-3 shadow-[0_18px_54px_-46px_rgba(15,23,42,0.34)] ring-1 ring-slate-200/55 backdrop-blur-xl dark:bg-white/[0.06] dark:ring-white/[0.08]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold tracking-[0.12em] text-blue-600 uppercase dark:text-[#93C5FD]">
                    Real dashboard analytics
                  </p>
                  <p className="font-heading text-lg font-semibold leading-tight tracking-tight text-slate-950 dark:text-[#F8FAFC] sm:text-xl">
                    What needs attention now?
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-[#BFDBFE]">
                  <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                  Live routes
                </div>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 min-[1500px]:grid-cols-4">
              {previewStats.map((stat) => (
                <MockStat
                  key={stat.label}
                  label={stat.label}
                  tone={stat.tone}
                  value={stat.value}
                />
              ))}
            </div>

            <div className="grid min-w-0 gap-3 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <PreviewPanel title="Today's Plan">
                <PreviewTask label="Course linked" title="Review database notes" />
                <PreviewTask label="Assignment linked" title="Outline lab report" />
              </PreviewPanel>

              <PreviewPanel title="Upcoming Pressure">
                <DeadlineRow label="Assignments" value="Sorted" />
                <DeadlineRow label="Deadlines" value="Synced" />
                <DeadlineRow label="Overdue" value="Flagged" tone="danger" />
              </PreviewPanel>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function DashboardCanvas() {
  return (
    <div className="relative rounded-[26px] bg-white/62 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] ring-1 ring-slate-200/45 backdrop-blur-xl dark:bg-[#07111F]/64 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:ring-white/[0.08] sm:p-5">
      <div className="grid min-w-0 gap-4 xl:grid-cols-[13.5rem_minmax(0,1fr)]">
        <PreviewSidebar />

        <div className="min-w-0 space-y-4">
          <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(13rem,0.44fr)]">
            <div className="min-w-0 rounded-[22px] bg-white/84 p-4 shadow-[0_18px_54px_-46px_rgba(15,23,42,0.34)] ring-1 ring-slate-200/55 backdrop-blur-xl dark:bg-white/[0.06] dark:ring-white/[0.08]">
              <p className="truncate text-[11px] font-semibold tracking-[0.12em] text-blue-600 uppercase dark:text-[#93C5FD]">
                Overview
              </p>
              <p className="mt-2 font-heading text-xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-[#F8FAFC] sm:text-2xl">
                Real analytics from saved student data
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill label="Protected" tone="primary" />
                <Pill label="User scoped" />
              </div>
            </div>
            <div className="min-w-0 rounded-[22px] bg-white/84 p-4 shadow-[0_18px_54px_-46px_rgba(15,23,42,0.34)] ring-1 ring-slate-200/55 backdrop-blur-xl dark:bg-white/[0.06] dark:ring-white/[0.08]">
              <p className="truncate text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase dark:text-[#94A3B8]">
                Settings
              </p>
              <p className="mt-2 text-sm font-semibold leading-tight text-slate-950 dark:text-[#F8FAFC]">
                Profile and academic info
              </p>
              <div className="mt-4 h-2 rounded-full bg-slate-200/80 dark:bg-white/[0.08]">
                <div className="h-full w-2/3 rounded-full bg-[linear-gradient(90deg,#60A5FA,#8B5CF6)]" />
              </div>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 min-[1500px]:grid-cols-4">
            {previewStats.map((stat) => (
              <MockStat
                key={stat.label}
                label={stat.label}
                tone={stat.tone}
                value={stat.value}
              />
            ))}
          </div>

          <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(14rem,0.9fr)]">
            <PreviewPanel title="Charts Included">
              <div className="grid h-32 min-w-0 grid-cols-7 items-end gap-2">
                {[28, 54, 42, 76, 64, 38, 50].map((height, index) => (
                  <span
                    className={cn(
                      "rounded-t-xl shadow-[0_14px_28px_-18px_rgba(15,23,42,0.42)]",
                      index % 4 === 0 && "bg-[#60A5FA]",
                      index % 4 === 1 && "bg-[#8B5CF6]",
                      index % 4 === 2 && "bg-[#38BDF8]",
                      index % 4 === 3 && "bg-[#F59E0B]"
                    )}
                    key={index}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="grid min-w-0 gap-3 sm:grid-cols-3">
                <MiniPanel label="Study" value="Hours by day" tone="cyan" />
                <MiniPanel label="Tasks" value="Status mix" tone="blue" />
                <MiniPanel label="GPA" value="Trend line" tone="violet" />
              </div>
            </PreviewPanel>

            <PreviewPanel title="Workflow Coverage">
              <ChecklistItem compact>Organize courses and work</ChecklistItem>
              <ChecklistItem compact>Plan the week and log study time</ChecklistItem>
              <ChecklistItem compact>Review analytics and GPA trends</ChecklistItem>
            </PreviewPanel>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewSidebar({ compact = false }: { compact?: boolean }) {
  const items = compact
    ? previewSidebarRoutes.filter((route) =>
        ["Overview", "Courses", "Tasks", "Notes", "Weekly Plan"].includes(route.label)
      )
    : previewSidebarRoutes;

  return (
    <aside className="relative min-w-0 overflow-hidden rounded-[22px] bg-[linear-gradient(180deg,#0F172A_0%,#111C3F_54%,#2E1065_100%)] p-4 text-white shadow-[0_30px_80px_-50px_rgba(0,0,0,0.92)] ring-1 ring-white/[0.1]">
      <div className="pointer-events-none absolute inset-x-4 top-0 h-24 rounded-full bg-[#60A5FA]/18 blur-2xl" />
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#60A5FA,#8B5CF6,#38BDF8)] text-sm font-semibold text-white shadow-[0_20px_42px_-26px_rgba(96,165,250,0.92)]">
          SP
        </span>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold">Student OS</p>
          <p className="truncate text-xs text-[#CBD5E1]">Protected workspace</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#93C5FD] uppercase">
          Route map
        </p>
        <span className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[10px] font-semibold text-[#CBD5E1]">
          {items.length} live
        </span>
      </div>
      <div className={cn("mt-3 space-y-1.5", compact && "grid gap-1.5 space-y-0 sm:grid-cols-2 xl:block xl:space-y-1.5")}>
        {items.map((item, index) => (
          <div
            className={cn(
              "group flex min-w-0 items-center gap-2.5 rounded-[15px] px-2.5 py-2.5 text-sm transition-colors",
              index === 0
                ? "border border-white/[0.12] bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                : "text-[#CBD5E1]"
            )}
            key={item.label}
          >
            <PreviewRouteIcon active={index === 0} tone={item.tone} />
            <div className="min-w-0">
              <p className="truncate font-semibold leading-tight">{item.label}</p>
              {!compact && (
                <p className="mt-0.5 truncate text-[11px] leading-tight text-[#94A3B8]">
                  {item.meta}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      {!compact && (
        <div className="mt-5 rounded-[18px] border border-white/[0.1] bg-white/[0.08] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#BAE6FD] uppercase">
            Semester signal
          </p>
          <p className="mt-2 text-sm font-semibold leading-tight text-white">
            Courses, tasks, study, and GPA stay connected.
          </p>
        </div>
      )}
    </aside>
  );
}

function PreviewRouteIcon({
  active,
  tone
}: {
  active: boolean;
  tone: "blue" | "violet" | "cyan" | "amber";
}) {
  const accent = accentClasses[tone];

  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-xl border bg-white/[0.06]",
        active ? "border-white/[0.18]" : "border-white/[0.08]"
      )}
    >
      <span className={cn("size-2.5 rounded-full", accent.dot)} />
    </span>
  );
}

function PreviewPanel({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="min-w-0 overflow-hidden border-transparent bg-white/84 shadow-[0_18px_54px_-46px_rgba(15,23,42,0.34)] ring-1 ring-slate-200/55 backdrop-blur-xl dark:bg-white/[0.06] dark:ring-white/[0.08]">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg leading-tight text-slate-950 dark:text-[#F8FAFC]">
          <span className="size-2 rounded-full bg-[#38BDF8]" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}

function HeroMetric({
  label,
  value,
  description,
  tone
}: {
  label: string;
  value: string;
  description: string;
  tone: "blue" | "violet" | "cyan";
}) {
  const accent = accentClasses[tone];

  return (
    <Card className={cn("relative min-w-0 overflow-hidden rounded-[22px] p-4", glassPanel)}>
      <span className={cn("mb-4 block size-2.5 rounded-full", accent.dot)} />
      <p className="truncate text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase dark:text-[#94A3B8]">
        {label}
      </p>
      <p className="mt-2 font-heading text-base font-semibold leading-tight text-slate-950 dark:text-[#F8FAFC]">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-[#CBD5E1]">
        {description}
      </p>
    </Card>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description,
  centered = false
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("space-y-4", centered && "mx-auto max-w-3xl text-center")}>
      <p className="text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase dark:text-[#93C5FD]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-[#F8FAFC] sm:text-[2.45rem]">
        {title}
      </h2>
      <p className="text-base leading-8 text-slate-600 dark:text-[#CBD5E1]">
        {description}
      </p>
    </div>
  );
}

function MockStat({
  label,
  value,
  tone = "blue"
}: {
  label: string;
  value: string;
  tone?: "blue" | "violet" | "cyan" | "amber";
}) {
  const accent = accentClasses[tone];

  return (
    <div className="min-w-0 rounded-[18px] bg-white/78 p-3 shadow-[0_16px_44px_-40px_rgba(15,23,42,0.34)] ring-1 ring-slate-200/55 backdrop-blur-xl dark:bg-white/[0.055] dark:ring-white/[0.08] sm:p-3.5">
      <div className="flex min-w-0 items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold tracking-[0.12em] text-slate-500 uppercase dark:text-[#94A3B8] sm:text-[11px]">
            {label}
          </p>
          <p className="mt-2 break-words font-mono text-sm font-semibold leading-snug text-slate-950 dark:text-[#F8FAFC]">
            {value}
          </p>
        </div>
        <span className={cn("mt-1 size-2.5 rounded-full", accent.dot)} />
      </div>
    </div>
  );
}

function MiniPanel({
  label,
  value,
  tone
}: {
  label: string;
  value: string;
  tone: "blue" | "violet" | "cyan";
}) {
  const accent = accentClasses[tone];

  return (
    <div className="min-w-0 rounded-[16px] bg-slate-50/78 p-3 ring-1 ring-slate-200/55 backdrop-blur dark:bg-white/[0.04] dark:ring-white/[0.08]">
      <p className={cn("truncate text-[10px] font-semibold tracking-[0.12em] uppercase sm:text-xs", accent.text)}>
        {label}
      </p>
      <p className="mt-2 text-xs font-semibold leading-tight text-slate-950 dark:text-[#F8FAFC] sm:text-sm">
        {value}
      </p>
    </div>
  );
}

function PreviewTask({ label, title }: { label: string; title: string }) {
  return (
    <div className="min-w-0 rounded-[16px] bg-blue-500/8 p-4 ring-1 ring-blue-500/15 backdrop-blur dark:bg-[#60A5FA]/8">
      <p className="truncate text-[11px] font-semibold tracking-[0.12em] text-blue-600 uppercase dark:text-[#93C5FD]">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold leading-tight text-slate-950 dark:text-[#F8FAFC]">
        {title}
      </p>
    </div>
  );
}

function DeadlineRow({
  label,
  value,
  tone = "default"
}: {
  label: string;
  value: string;
  tone?: "default" | "danger";
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-[16px] bg-white/60 px-4 py-3 ring-1 ring-slate-200/55 backdrop-blur dark:bg-white/[0.04] dark:ring-white/[0.08]">
      <p className="min-w-0 truncate text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">{label}</p>
      <span
        className={cn(
          "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold",
          tone === "danger"
            ? "border-rose-500/20 bg-rose-500/10 text-rose-500 dark:text-[#F43F5E]"
            : "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-[#DDD6FE]"
        )}
      >
        {value}
      </span>
    </div>
  );
}

function ChecklistItem({
  children,
  compact = false
}: {
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-start gap-3", compact && "gap-2.5")}>
      <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 dark:text-[#22C55E]">
        <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 24 24">
          <path
            d="m5.75 12.5 4 4 8.5-9"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      </span>
      <p
        className={cn(
          "text-sm leading-7 text-slate-600 dark:text-[#CBD5E1]",
          compact && "leading-6"
        )}
      >
        {children}
      </p>
    </div>
  );
}

function NavAnchor({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-500/10 hover:text-slate-950 dark:text-[#CBD5E1] dark:hover:bg-white/[0.08] dark:hover:text-white"
      href={href}
    >
      {children}
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "block text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-[#CBD5E1] dark:hover:text-white";

  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

function ActionLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "light" | "light-outline";
  size?: "default" | "lg";
  className?: string;
}) {
  const linkClassName = cn(
    "inline-flex shrink-0 items-center justify-center rounded-[14px] font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] active:translate-y-0 dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#050816]",
    size === "lg" ? "h-12 px-6 text-base" : "h-11 px-4 text-sm",
    variant === "primary" &&
      "bg-[linear-gradient(135deg,#2563EB_0%,#60A5FA_45%,#8B5CF6_100%)] text-white shadow-[0_24px_48px_-24px_rgba(96,165,250,0.82)] hover:-translate-y-0.5 hover:shadow-[0_28px_64px_-24px_rgba(139,92,246,0.58)]",
    variant === "outline" &&
      "border border-slate-200/80 bg-white/72 text-slate-950 shadow-[0_18px_40px_-34px_rgba(15,23,42,0.36)] backdrop-blur-xl hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-white dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1]",
    variant === "ghost" &&
      "bg-transparent text-slate-900 hover:-translate-y-0.5 hover:bg-blue-500/10 dark:text-white dark:hover:bg-white/[0.08]",
    variant === "light" &&
      "bg-white !text-slate-950 shadow-[0_22px_54px_-28px_rgba(255,255,255,0.7)] hover:-translate-y-0.5 hover:bg-[#F8FAFC] dark:bg-white dark:!text-slate-950 dark:hover:bg-slate-100",
    variant === "light-outline" &&
      "border border-white/18 bg-white/[0.08] text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.13]",
    className
  );

  if (href.startsWith("#")) {
    return (
      <a className={linkClassName} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={linkClassName} href={href}>
      {children}
    </Link>
  );
}

function Reveal({
  children,
  className,
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.42, delay, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.28 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  };

  return (
    <button
      aria-label="Back to top"
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-5 right-5 z-50 inline-flex size-12 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/86 text-slate-950 shadow-[0_22px_54px_-30px_rgba(15,23,42,0.46)] backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:border-white/[0.14] dark:bg-white/[0.08] dark:text-white dark:shadow-[0_28px_70px_-34px_rgba(0,0,0,0.72)] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#050816] sm:bottom-6 sm:right-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
      onClick={scrollToTop}
      tabIndex={visible ? 0 : -1}
      type="button"
    >
      <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 19V5m0 0-6 6m6-6 6 6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </button>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-[0.16em] text-blue-700 shadow-[0_18px_38px_-30px_rgba(37,99,235,0.74)] backdrop-blur-xl dark:border-white/[0.14] dark:bg-white/[0.06] dark:text-[#BFDBFE]">
      <span className="mr-2 size-1.5 rounded-full bg-[#38BDF8]" />
      {children}
    </span>
  );
}

function FeatureIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M7 7.25h10M7 12h10M7 16.75h6.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <path
        d="M5.75 4.75h12.5a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H5.75a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function Pill({
  label,
  tone = "default"
}: {
  label: string;
  tone?: "default" | "primary";
}) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        tone === "primary"
          ? "border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]"
          : "border border-slate-200/80 bg-white/70 text-slate-600 dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-[#CBD5E1]"
      )}
    >
      {label}
    </span>
  );
}
