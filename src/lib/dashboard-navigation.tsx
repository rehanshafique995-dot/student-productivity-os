import type { ReactNode } from "react";

export type DashboardNavItem = {
  title: string;
  href:
    | "/dashboard"
    | "/dashboard/courses"
    | "/dashboard/assignments"
    | "/dashboard/deadlines"
    | "/dashboard/notes"
    | "/dashboard/gpa"
    | "/dashboard/study-sessions"
    | "/dashboard/weekly-plan"
    | "/dashboard/settings";
  description: string;
  icon: ReactNode;
};

export const dashboardNavItems: DashboardNavItem[] = [
  {
    title: "Overview",
    href: "/dashboard",
    description: "Your academic command center",
    icon: <OverviewIcon />
  },
  {
    title: "Courses",
    href: "/dashboard/courses",
    description: "Manage semester classes",
    icon: <CoursesIcon />
  },
  {
    title: "Assignments",
    href: "/dashboard/assignments",
    description: "Track academic work",
    icon: <AssignmentsIcon />
  },
  {
    title: "Deadlines",
    href: "/dashboard/deadlines",
    description: "See what is coming next",
    icon: <DeadlinesIcon />
  },
  {
    title: "Notes",
    href: "/dashboard/notes",
    description: "Organize course knowledge",
    icon: <NotesIcon />
  },
  {
    title: "GPA",
    href: "/dashboard/gpa",
    description: "Estimate semester performance",
    icon: <GpaIcon />
  },
  {
    title: "Study Sessions",
    href: "/dashboard/study-sessions",
    description: "Log focus time",
    icon: <StudySessionsIcon />
  },
  {
    title: "Weekly Plan",
    href: "/dashboard/weekly-plan",
    description: "Plan Monday to Sunday",
    icon: <WeeklyPlanIcon />
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    description: "Preferences and account defaults",
    icon: <SettingsIcon />
  }
];

export function isDashboardRouteActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getDashboardPageMeta(pathname: string) {
  return (
    dashboardNavItems.find((item) => isDashboardRouteActive(pathname, item.href)) ??
    dashboardNavItems[0]
  );
}

function OverviewIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M5.75 6.25h5.5v5.5h-5.5zM12.75 6.25h5.5v3.25h-5.5zM12.75 11h5.5v7.75h-5.5zM5.75 13.25h5.5V18.75h-5.5z"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CoursesIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M6.25 5.75h11.5v12.5H6.25z"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M9 9h6M9 12h6M9 15h3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function AssignmentsIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M8 6.75h8M8 11.5h8M8 16.25h5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <path
        d="M6.25 4.75h11.5A2 2 0 0 1 19.75 6.75v10.5a2 2 0 0 1-2 2H6.25a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function DeadlinesIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7.75" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 8.25V12l2.75 2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function NotesIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M7 4.75h9.75A2.25 2.25 0 0 1 19 7v10.25a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8.75 9h6.5M8.75 12h6.5M8.75 15h4.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function GpaIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M6 18.25h12"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <path
        d="m7 14.75 2.75-3 2.5 2 4-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function StudySessionsIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7.75" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 7.75v4.5l3 1.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function WeeklyPlanIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M7 4.75v2.5M17 4.75v2.5M5.75 9.25h12.5M6.25 6.75h11.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H6.25a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
      <path
        d="m9.5 13 1.5 1.5 3.5-3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg aria-hidden="true" className="size-[18px]" fill="none" viewBox="0 0 24 24">
      <path
        d="M12 9.25A2.75 2.75 0 1 0 12 14.75 2.75 2.75 0 0 0 12 9.25Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M18.25 12a6.58 6.58 0 0 0-.08-.97l1.72-1.34-1.63-2.82-2.08.65a7.13 7.13 0 0 0-1.68-.97l-.35-2.15h-3.26l-.35 2.15c-.6.2-1.17.52-1.68.97l-2.08-.65-1.63 2.82 1.72 1.34a6.58 6.58 0 0 0 0 1.94l-1.72 1.34 1.63 2.82 2.08-.65c.5.45 1.08.77 1.68.97l.35 2.15h3.26l.35-2.15c.6-.2 1.17-.52 1.68-.97l2.08.65 1.63-2.82-1.72-1.34c.05-.32.08-.65.08-.97Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}
