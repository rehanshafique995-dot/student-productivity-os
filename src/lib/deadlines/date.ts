import type { Deadline } from "@/lib/deadlines/types";

export function isDeadlineOverdue(deadline: Deadline) {
  if (deadline.isCompleted) {
    return false;
  }

  return new Date(deadline.dueDate).getTime() < Date.now();
}

export function formatDeadlineDate(dueDate: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dueDate));
}

export function getDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function isUpcomingDeadline(deadline: Deadline) {
  if (deadline.isCompleted || isDeadlineOverdue(deadline)) {
    return false;
  }

  const dueAt = new Date(deadline.dueDate).getTime();
  const now = Date.now();
  const weekFromNow = now + 1000 * 60 * 60 * 24 * 7;

  return dueAt >= now && dueAt <= weekFromNow;
}
