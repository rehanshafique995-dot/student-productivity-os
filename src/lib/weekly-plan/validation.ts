import { getDayOfWeekIndex, isDateKey } from "@/lib/weekly-plan/date";
import type {
  WeeklyPlanActionState,
  WeeklyPlanFormErrors,
  WeeklyPlanFormValues,
  WeeklyPlanItemStatus
} from "@/lib/weekly-plan/types";
import { weeklyPlanItemStatuses } from "@/lib/weekly-plan/types";

export const emptyWeeklyPlanFormValues: WeeklyPlanFormValues = {
  title: "",
  description: "",
  plannedDate: "",
  courseId: "",
  assignmentId: "",
  status: "planned"
};

export const initialWeeklyPlanActionState: WeeklyPlanActionState = {
  status: "idle",
  values: emptyWeeklyPlanFormValues
};

export type ValidatedWeeklyPlanItemInput = {
  title: string;
  description: string | null;
  dayOfWeek: number;
  plannedDate: string;
  courseId: string | null;
  assignmentId: string | null;
  status: WeeklyPlanItemStatus;
};

export function getWeeklyPlanFormValues(formData: FormData): WeeklyPlanFormValues {
  return {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    plannedDate: getString(formData, "plannedDate"),
    courseId: getString(formData, "courseId"),
    assignmentId: getString(formData, "assignmentId"),
    status: normalizeStatus(getString(formData, "status"))
  };
}

export function validateWeeklyPlanForm(values: WeeklyPlanFormValues) {
  const errors: WeeklyPlanFormErrors = {};

  if (values.title.trim().length < 2) {
    errors.title = "Plan item title must be at least 2 characters.";
  }

  if (values.title.trim().length > 120) {
    errors.title = "Plan item title must be 120 characters or fewer.";
  }

  if (values.description.trim().length > 600) {
    errors.description = "Description must be 600 characters or fewer.";
  }

  if (!isDateKey(values.plannedDate)) {
    errors.plannedDate = "Choose a valid day for this week.";
  }

  if (!weeklyPlanItemStatuses.includes(values.status)) {
    errors.status = "Choose a valid status.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false as const,
      errors
    };
  }

  return {
    ok: true as const,
    data: {
      title: values.title.trim(),
      description: nullableString(values.description),
      dayOfWeek: getDayOfWeekIndex(values.plannedDate),
      plannedDate: values.plannedDate,
      courseId: nullableString(values.courseId),
      assignmentId: nullableString(values.assignmentId),
      status: values.status
    } satisfies ValidatedWeeklyPlanItemInput
  };
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function nullableString(value: string) {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}

function normalizeStatus(value: string): WeeklyPlanItemStatus {
  return weeklyPlanItemStatuses.includes(value as WeeklyPlanItemStatus)
    ? (value as WeeklyPlanItemStatus)
    : "planned";
}
