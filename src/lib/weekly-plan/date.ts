import type { WeekDay, WeeklyPlanItem } from "@/lib/weekly-plan/types";

const DAY_LABELS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
] as const;

export function getCurrentWeekDays(now = new Date()): WeekDay[] {
  const weekStart = getWeekStart(now);

  return Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    return {
      dayOfWeek: index,
      dateKey: toDateKey(date),
      label: DAY_LABELS[index],
      shortLabel: DAY_LABELS[index].slice(0, 3),
      displayDate: new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric"
      }).format(date)
    };
  });
}

export function getCurrentWeekRange(now = new Date()) {
  const days = getCurrentWeekDays(now);

  return {
    weekStart: days[0].dateKey,
    weekEnd: days[6].dateKey,
    days
  };
}

export function getDayOfWeekIndex(dateKey: string) {
  const date = dateKeyToDate(dateKey);
  const day = date.getDay();

  return (day + 6) % 7;
}

export function groupItemsByDay(items: WeeklyPlanItem[], days: WeekDay[]) {
  const groupedItems = new Map<number, WeeklyPlanItem[]>();

  for (const day of days) {
    groupedItems.set(day.dayOfWeek, []);
  }

  for (const item of items) {
    const existingItems = groupedItems.get(item.dayOfWeek) ?? [];
    existingItems.push(item);
    groupedItems.set(item.dayOfWeek, existingItems);
  }

  return days.map((day) => ({
    day,
    items: groupedItems.get(day.dayOfWeek) ?? []
  }));
}

export function formatPlannedDate(value: string) {
  const date = dateKeyToDate(value);

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric"
  }).format(date);
}

export function formatWeekRange(weekStart: string, weekEnd: string) {
  return `${formatPlannedDate(weekStart)} - ${formatPlannedDate(weekEnd)}`;
}

export function isDateKey(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = dateKeyToDate(value);

  return toDateKey(date) === value;
}

function getWeekStart(now: Date) {
  const weekStart = new Date(now);
  const mondayOffset = (weekStart.getDay() + 6) % 7;
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - mondayOffset);

  return weekStart;
}

function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function dateKeyToDate(value: string) {
  const [year = "0", month = "1", day = "1"] = value.split("-");

  return new Date(Number(year), Number(month) - 1, Number(day));
}
