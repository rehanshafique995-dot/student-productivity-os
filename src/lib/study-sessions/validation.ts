import type {
  StudySessionActionState,
  StudySessionFormErrors,
  StudySessionFormValues
} from "@/lib/study-sessions/types";

export const emptyStudySessionFormValues: StudySessionFormValues = {
  courseId: "",
  date: "",
  durationMinutes: "",
  focusRating: "",
  notes: ""
};

export const initialStudySessionActionState: StudySessionActionState = {
  status: "idle",
  values: emptyStudySessionFormValues
};

export type ValidatedStudySessionInput = {
  courseId: string | null;
  date: string;
  durationMinutes: number;
  focusRating: number | null;
  notes: string | null;
};

export function getStudySessionFormValues(
  formData: FormData
): StudySessionFormValues {
  return {
    courseId: getString(formData, "courseId"),
    date: getString(formData, "date"),
    durationMinutes: getString(formData, "durationMinutes"),
    focusRating: getString(formData, "focusRating"),
    notes: getString(formData, "notes")
  };
}

export function validateStudySessionForm(values: StudySessionFormValues) {
  const errors: StudySessionFormErrors = {};
  const date = new Date(values.date);
  const durationMinutes = Number(values.durationMinutes);
  const focusRating =
    values.focusRating.trim().length > 0 ? Number(values.focusRating) : null;

  if (!values.date || Number.isNaN(date.getTime())) {
    errors.date = "Choose a valid study date.";
  }

  if (
    !Number.isInteger(durationMinutes) ||
    durationMinutes < 1 ||
    durationMinutes > 1440
  ) {
    errors.durationMinutes = "Duration must be a whole number from 1 to 1440.";
  }

  if (
    focusRating !== null &&
    (!Number.isInteger(focusRating) || focusRating < 1 || focusRating > 5)
  ) {
    errors.focusRating = "Focus rating must be a whole number from 1 to 5.";
  }

  if (values.notes.trim().length > 600) {
    errors.notes = "Notes must be 600 characters or fewer.";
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
      courseId: nullableString(values.courseId),
      date: date.toISOString(),
      durationMinutes,
      focusRating,
      notes: nullableString(values.notes)
    } satisfies ValidatedStudySessionInput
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
