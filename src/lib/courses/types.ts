export type Course = {
  id: string;
  userId: string;
  courseName: string;
  courseCode: string;
  instructorName: string | null;
  creditHours: number;
  semester: string;
  color: string | null;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CourseFormValues = {
  courseName: string;
  courseCode: string;
  instructorName: string;
  creditHours: string;
  semester: string;
  color: string;
  description: string;
};

export type CourseFormErrors = Partial<Record<keyof CourseFormValues, string>>;

export type CourseActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: CourseFormErrors;
  values: CourseFormValues;
};
