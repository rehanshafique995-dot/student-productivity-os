import type {
  GpaActionState,
  GpaFormEntryValues,
  GpaFormErrors,
  GpaFormValues
} from "@/lib/gpa/types";

const MAX_GPA_ENTRIES = 12;

export const emptyGpaFormValues: GpaFormValues = {
  semester: "",
  entries: [createEmptyEntry(), createEmptyEntry()]
};

export const initialGpaActionState: GpaActionState = {
  status: "idle",
  values: emptyGpaFormValues
};

export type ValidatedGpaEntryInput = {
  courseName: string;
  creditHours: number;
  grade: string;
  gradePoints: number;
};

export type ValidatedGpaRecordInput = {
  semester: string;
  entries: ValidatedGpaEntryInput[];
};

export function getGpaFormValues(formData: FormData): GpaFormValues {
  const courseNames = getStringList(formData, "courseName");
  const creditHours = getStringList(formData, "creditHours");
  const grades = getStringList(formData, "grade");
  const gradePoints = getStringList(formData, "gradePoints");
  const rowCount = Math.max(
    courseNames.length,
    creditHours.length,
    grades.length,
    gradePoints.length
  );

  return {
    semester: getString(formData, "semester"),
    entries: Array.from({ length: rowCount }).map((_, index) => ({
      courseName: courseNames[index] ?? "",
      creditHours: creditHours[index] ?? "",
      grade: grades[index] ?? "",
      gradePoints: gradePoints[index] ?? ""
    }))
  };
}

export function validateGpaForm(values: GpaFormValues) {
  const errors: GpaFormErrors = {};
  const entries: ValidatedGpaEntryInput[] = [];

  if (values.semester.trim().length < 2) {
    errors.semester = "Semester must be at least 2 characters.";
  }

  if (values.semester.trim().length > 40) {
    errors.semester = "Semester must be 40 characters or fewer.";
  }

  if (values.entries.length > MAX_GPA_ENTRIES) {
    errors.entries = `Use ${MAX_GPA_ENTRIES} courses or fewer per semester record.`;
  }

  for (const entry of values.entries) {
    if (isBlankEntry(entry)) {
      continue;
    }

    const creditHours = Number(entry.creditHours);
    const gradePoints = Number(entry.gradePoints);

    if (
      !entry.courseName ||
      !entry.creditHours ||
      !entry.grade ||
      !entry.gradePoints
    ) {
      errors.entries = "Complete every started course row.";
      break;
    }

    if (entry.courseName.length < 2 || entry.courseName.length > 100) {
      errors.entries = "Course names must be 2-100 characters.";
      break;
    }

    if (!Number.isInteger(creditHours) || creditHours < 1 || creditHours > 8) {
      errors.entries = "Credit hours must be whole numbers from 1 to 8.";
      break;
    }

    if (entry.grade.length > 12) {
      errors.entries = "Grade labels must be 12 characters or fewer.";
      break;
    }

    if (!Number.isFinite(gradePoints) || gradePoints < 0 || gradePoints > 4) {
      errors.entries = "Grade points must be numbers from 0.00 to 4.00.";
      break;
    }

    entries.push({
      courseName: entry.courseName,
      creditHours,
      grade: entry.grade.toUpperCase(),
      gradePoints
    });
  }

  if (!errors.entries && entries.length === 0) {
    errors.entries = "Add at least one completed course row.";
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
      semester: values.semester.trim(),
      entries
    } satisfies ValidatedGpaRecordInput
  };
}

function createEmptyEntry(): GpaFormEntryValues {
  return {
    courseName: "",
    creditHours: "",
    grade: "",
    gradePoints: ""
  };
}

function isBlankEntry(entry: GpaFormEntryValues) {
  return (
    !entry.courseName &&
    !entry.creditHours &&
    !entry.grade &&
    !entry.gradePoints
  );
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function getStringList(formData: FormData, key: string) {
  return formData
    .getAll(key)
    .map((value) => (typeof value === "string" ? value.trim() : ""));
}
