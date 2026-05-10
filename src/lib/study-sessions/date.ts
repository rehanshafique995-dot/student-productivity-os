import type {
  StudyCourseSummary,
  StudyDaySummary,
  StudySession,
  WeeklyStudySummary
} from "@/lib/study-sessions/types";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function buildWeeklyStudySummary(
  sessions: StudySession[],
  now = new Date()
): WeeklyStudySummary {
  const { weekStart, weekEnd } = getWeekRange(now);
  const weeklySessions = sessions.filter((session) => {
    const sessionDate = new Date(session.date);

    return sessionDate >= weekStart && sessionDate < weekEnd;
  });
  const dayTotals = buildDayTotals(weeklySessions, weekStart);
  const courseTotals = buildCourseTotals(weeklySessions);
  const totalMinutes = weeklySessions.reduce(
    (sum, session) => sum + session.durationMinutes,
    0
  );
  const focusRatings = weeklySessions
    .map((session) => session.focusRating)
    .filter((rating): rating is number => rating !== null);
  const averageFocus =
    focusRatings.length > 0
      ? roundToOneDecimal(
          focusRatings.reduce((sum, rating) => sum + rating, 0) / focusRatings.length
        )
      : null;

  return {
    weekStart,
    weekEnd,
    sessions: weeklySessions,
    dayTotals,
    courseTotals,
    totalMinutes,
    totalHours: minutesToHours(totalMinutes),
    sessionCount: weeklySessions.length,
    averageFocus,
    topCourseLabel: courseTotals[0]?.courseCode ?? courseTotals[0]?.courseName ?? "N/A"
  };
}

export function formatSessionDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

export function formatWeekRange(start: Date, end: Date) {
  const endInclusive = new Date(end.getTime() - 1);
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric"
  });

  return `${formatter.format(start)} - ${formatter.format(endInclusive)}`;
}

export function formatDuration(minutes: number) {
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function minutesToHours(minutes: number) {
  return Math.round((minutes / 60) * 100) / 100;
}

function getWeekRange(now: Date) {
  const weekStart = new Date(now);
  const mondayOffset = (weekStart.getDay() + 6) % 7;
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - mondayOffset);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 7);

  return { weekStart, weekEnd };
}

function buildDayTotals(
  sessions: StudySession[],
  weekStart: Date
): StudyDaySummary[] {
  const days = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    return {
      date,
      minutes: 0
    };
  });

  for (const session of sessions) {
    const date = new Date(session.date);
    const dayIndex = Math.floor(
      (startOfDay(date).getTime() - weekStart.getTime()) / 86_400_000
    );

    if (dayIndex >= 0 && dayIndex < days.length) {
      days[dayIndex].minutes += session.durationMinutes;
    }
  }

  return days.map((day, index) => ({
    dateKey: day.date.toISOString().slice(0, 10),
    dayLabel: DAY_LABELS[index],
    minutes: day.minutes,
    hours: minutesToHours(day.minutes)
  }));
}

function buildCourseTotals(sessions: StudySession[]): StudyCourseSummary[] {
  const courseTotals = new Map<string, StudyCourseSummary>();

  for (const session of sessions) {
    const key = session.courseId ?? "unassigned";
    const existingSummary =
      courseTotals.get(key) ??
      ({
        courseId: session.courseId,
        courseName: session.course?.courseName ?? "Unassigned",
        courseCode: session.course?.courseCode ?? null,
        color: session.course?.color ?? "var(--muted-foreground)",
        minutes: 0,
        hours: 0
      } satisfies StudyCourseSummary);

    existingSummary.minutes += session.durationMinutes;
    existingSummary.hours = minutesToHours(existingSummary.minutes);
    courseTotals.set(key, existingSummary);
  }

  return [...courseTotals.values()].sort((a, b) => b.minutes - a.minutes);
}

function startOfDay(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return start;
}

function roundToOneDecimal(value: number) {
  return Math.round(value * 10) / 10;
}
