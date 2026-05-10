import type {
  CourseActionState,
  CourseFormErrors,
  CourseFormValues
} from "@/lib/courses/types";

export const COURSE_COLORS = [
  "#2f6fed",
  "#2aa79b",
  "#f2b84b",
  "#e76f67",
  "#7c5cff",
  "#112033"
] as const;

export const emptyCourseFormValues: CourseFormValues = {
  courseName: "",
  courseCode: "",
  instructorName: "",
  creditHours: "",
  semester: "",
  color: COURSE_COLORS[0],
  description: ""
};

export const initialCourseActionState: CourseActionState = {
  status: "idle",
  values: emptyCourseFormValues
};

export type ValidatedCourseInput = {
  courseName: string;
  courseCode: string;
  instructorName: string | null;
  creditHours: number;
  semester: string;
  color: string | null;
  description: string | null;
};

export function getCourseFormValues(formData: FormData): CourseFormValues {
  return {
    courseName: getString(formData, "courseName"),
    courseCode: getString(formData, "courseCode").toUpperCase(),
    instructorName: getString(formData, "instructorName"),
    creditHours: getString(formData, "creditHours"),
    semester: getString(formData, "semester"),
    color: getString(formData, "color") || COURSE_COLORS[0],
    description: getString(formData, "description")
  };
}

export function validateCourseForm(values: CourseFormValues) {
  const errors: CourseFormErrors = {};
  const creditHours = Number(values.creditHours);

  if (values.courseName.trim().length < 2) {
    errors.courseName = "Course name must be at least 2 characters.";
  }

  if (values.courseName.trim().length > 80) {
    errors.courseName = "Course name must be 80 characters or fewer.";
  }

  if (!/^[A-Z0-9][A-Z0-9 -]{1,19}$/.test(values.courseCode.trim())) {
    errors.courseCode = "Use 2-20 letters, numbers, spaces, or dashes.";
  }

  if (values.instructorName.trim().length > 80) {
    errors.instructorName = "Instructor name must be 80 characters or fewer.";
  }

  if (!Number.isInteger(creditHours) || creditHours < 1 || creditHours > 8) {
    errors.creditHours = "Credit hours must be a whole number from 1 to 8.";
  }

  if (values.semester.trim().length < 2) {
    errors.semester = "Semester is required.";
  }

  if (values.semester.trim().length > 40) {
    errors.semester = "Semester must be 40 characters or fewer.";
  }

  if (!/^#[0-9a-fA-F]{6}$/.test(values.color)) {
    errors.color = "Choose a valid color.";
  }

  if (values.description.trim().length > 500) {
    errors.description = "Description must be 500 characters or fewer.";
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
      courseName: values.courseName.trim(),
      courseCode: values.courseCode.trim().toUpperCase(),
      instructorName: nullableString(values.instructorName),
      creditHours,
      semester: values.semester.trim(),
      color: values.color,
      description: nullableString(values.description)
    } satisfies ValidatedCourseInput
  };
}

export function courseToFormValues(course: {
  courseName: string;
  courseCode: string;
  instructorName: string | null;
  creditHours: number;
  semester: string;
  color: string | null;
  description: string | null;
}): CourseFormValues {
  return {
    courseName: course.courseName,
    courseCode: course.courseCode,
    instructorName: course.instructorName ?? "",
    creditHours: String(course.creditHours),
    semester: course.semester,
    color: course.color ?? COURSE_COLORS[0],
    description: course.description ?? ""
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
