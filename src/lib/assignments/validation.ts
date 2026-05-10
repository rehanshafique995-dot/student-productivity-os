import type {
  AssignmentActionState,
  AssignmentFilters,
  AssignmentFormErrors,
  AssignmentFormValues,
  AssignmentPriority,
  AssignmentStatus
} from "@/lib/assignments/types";
import {
  assignmentPriorities,
  assignmentStatuses
} from "@/lib/assignments/types";

export const emptyAssignmentFormValues: AssignmentFormValues = {
  title: "",
  description: "",
  courseId: "",
  dueDate: "",
  priority: "medium",
  status: "pending",
  marksWeight: ""
};

export const initialAssignmentActionState: AssignmentActionState = {
  status: "idle",
  values: emptyAssignmentFormValues
};

export type ValidatedAssignmentInput = {
  title: string;
  description: string | null;
  courseId: string | null;
  dueDate: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  marksWeight: number | null;
};

export function getAssignmentFormValues(formData: FormData): AssignmentFormValues {
  return {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    courseId: getString(formData, "courseId"),
    dueDate: getString(formData, "dueDate"),
    priority: normalizePriority(getString(formData, "priority")),
    status: normalizeStatus(getString(formData, "status")),
    marksWeight: getString(formData, "marksWeight")
  };
}

export function validateAssignmentForm(values: AssignmentFormValues) {
  const errors: AssignmentFormErrors = {};
  const dueDate = new Date(values.dueDate);
  const marksWeight =
    values.marksWeight.trim().length > 0 ? Number(values.marksWeight) : null;

  if (values.title.trim().length < 2) {
    errors.title = "Assignment title must be at least 2 characters.";
  }

  if (values.title.trim().length > 120) {
    errors.title = "Assignment title must be 120 characters or fewer.";
  }

  if (values.description.trim().length > 600) {
    errors.description = "Description must be 600 characters or fewer.";
  }

  if (!values.dueDate || Number.isNaN(dueDate.getTime())) {
    errors.dueDate = "Choose a valid due date.";
  }

  if (!assignmentPriorities.includes(values.priority)) {
    errors.priority = "Choose a valid priority.";
  }

  if (!assignmentStatuses.includes(values.status)) {
    errors.status = "Choose a valid status.";
  }

  if (
    marksWeight !== null &&
    (!Number.isFinite(marksWeight) || marksWeight < 0 || marksWeight > 100)
  ) {
    errors.marksWeight = "Marks weight must be between 0 and 100.";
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
      courseId: nullableString(values.courseId),
      dueDate: dueDate.toISOString(),
      priority: values.priority,
      status: values.status,
      marksWeight
    } satisfies ValidatedAssignmentInput
  };
}

export function assignmentToFormValues(assignment: {
  title: string;
  description: string | null;
  courseId: string | null;
  dueDate: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  marksWeight: number | null;
}): AssignmentFormValues {
  return {
    title: assignment.title,
    description: assignment.description ?? "",
    courseId: assignment.courseId ?? "",
    dueDate: toDateTimeLocalValue(assignment.dueDate),
    priority: assignment.priority,
    status: assignment.status,
    marksWeight:
      assignment.marksWeight === null ? "" : String(assignment.marksWeight)
  };
}

export function parseAssignmentFilters(searchParams: {
  courseId?: string | string[];
  status?: string | string[];
  priority?: string | string[];
}): AssignmentFilters {
  const courseId = getSearchParam(searchParams.courseId);
  const status = normalizeOptionalStatus(getSearchParam(searchParams.status));
  const priority = normalizeOptionalPriority(getSearchParam(searchParams.priority));

  return {
    ...(courseId ? { courseId } : {}),
    ...(status ? { status } : {}),
    ...(priority ? { priority } : {})
  };
}

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function nullableString(value: string) {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}

function normalizePriority(value: string): AssignmentPriority {
  return assignmentPriorities.includes(value as AssignmentPriority)
    ? (value as AssignmentPriority)
    : "medium";
}

function normalizeStatus(value: string): AssignmentStatus {
  return assignmentStatuses.includes(value as AssignmentStatus)
    ? (value as AssignmentStatus)
    : "pending";
}

function normalizeOptionalPriority(value: string | undefined) {
  if (assignmentPriorities.includes(value as AssignmentPriority)) {
    return value as AssignmentPriority;
  }

  return undefined;
}

function normalizeOptionalStatus(value: string | undefined) {
  if (assignmentStatuses.includes(value as AssignmentStatus)) {
    return value as AssignmentStatus;
  }

  return undefined;
}

function toDateTimeLocalValue(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const offsetMs = date.getTimezoneOffset() * 60_000;
  const localDate = new Date(date.getTime() - offsetMs);

  return localDate.toISOString().slice(0, 16);
}
