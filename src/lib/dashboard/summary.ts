export type DashboardAssignmentStatus = "pending" | "in_progress" | "completed";

export type DashboardAssignmentInput = {
  status: DashboardAssignmentStatus;
  dueDate: string;
};

export type DashboardWeekDayInput = {
  dateKey: string;
};

export type DashboardDataPresenceInput = {
  courses: unknown[];
  assignments: unknown[];
  deadlines: unknown[];
  studySessions: unknown[];
  gpaRecords: unknown[];
  weeklyItems: unknown[];
};

export function getPendingAssignments<T extends DashboardAssignmentInput>(
  assignments: T[]
) {
  return assignments.filter((assignment) => assignment.status !== "completed");
}

export function getUpcomingAssignments<T extends DashboardAssignmentInput>(
  assignments: T[],
  now = Date.now(),
  limit = 4
) {
  return getPendingAssignments(assignments)
    .filter((assignment) => new Date(assignment.dueDate).getTime() >= now)
    .sort(
      (a, b) =>
        new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    )
    .slice(0, limit);
}

export function getTodayDateKey(
  days: DashboardWeekDayInput[],
  now = new Date()
) {
  return days[(now.getDay() + 6) % 7]?.dateKey ?? days[0]?.dateKey ?? "";
}

export function hasDashboardData(data: DashboardDataPresenceInput) {
  return (
    data.courses.length > 0 ||
    data.assignments.length > 0 ||
    data.deadlines.length > 0 ||
    data.studySessions.length > 0 ||
    data.gpaRecords.length > 0 ||
    data.weeklyItems.length > 0
  );
}

export function getAssignmentStatusData<T extends DashboardAssignmentInput>(
  assignments: T[]
) {
  const counts: Record<DashboardAssignmentStatus, number> = {
    pending: 0,
    in_progress: 0,
    completed: 0
  };

  for (const assignment of assignments) {
    counts[assignment.status] += 1;
  }

  return [
    {
      label: "Pending",
      value: counts.pending,
      color: "var(--warning)"
    },
    {
      label: "In Progress",
      value: counts.in_progress,
      color: "var(--primary)"
    },
    {
      label: "Completed",
      value: counts.completed,
      color: "var(--success)"
    }
  ].filter((item) => item.value > 0);
}
