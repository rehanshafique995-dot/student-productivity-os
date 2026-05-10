import type {
  ManualDeadlineActionState,
  ManualDeadlineFormErrors,
  ManualDeadlineFormValues,
  ManualDeadlineType
} from "@/lib/deadlines/types";
import { manualDeadlineTypes } from "@/lib/deadlines/types";

export const emptyManualDeadlineFormValues: ManualDeadlineFormValues = {
  title: "",
  description: "",
  dueDate: "",
  type: "quiz"
};

export const initialManualDeadlineActionState: ManualDeadlineActionState = {
  status: "idle",
  values: emptyManualDeadlineFormValues
};

export type ValidatedManualDeadlineInput = {
  title: string;
  description: string | null;
  dueDate: string;
  type: ManualDeadlineType;
};

export function getManualDeadlineFormValues(
  formData: FormData
): ManualDeadlineFormValues {
  return {
    title: getString(formData, "title"),
    description: getString(formData, "description"),
    dueDate: getString(formData, "dueDate"),
    type: normalizeManualDeadlineType(getString(formData, "type"))
  };
}

export function validateManualDeadlineForm(values: ManualDeadlineFormValues) {
  const errors: ManualDeadlineFormErrors = {};
  const dueDate = new Date(values.dueDate);

  if (values.title.trim().length < 2) {
    errors.title = "Deadline title must be at least 2 characters.";
  }

  if (values.title.trim().length > 120) {
    errors.title = "Deadline title must be 120 characters or fewer.";
  }

  if (values.description.trim().length > 600) {
    errors.description = "Description must be 600 characters or fewer.";
  }

  if (!values.dueDate || Number.isNaN(dueDate.getTime())) {
    errors.dueDate = "Choose a valid due date.";
  }

  if (!manualDeadlineTypes.includes(values.type)) {
    errors.type = "Choose a valid deadline type.";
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
      dueDate: dueDate.toISOString(),
      type: values.type
    } satisfies ValidatedManualDeadlineInput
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

function normalizeManualDeadlineType(value: string): ManualDeadlineType {
  return manualDeadlineTypes.includes(value as ManualDeadlineType)
    ? (value as ManualDeadlineType)
    : "quiz";
}
