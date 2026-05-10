export type GpaCourseEntry = {
  id: string;
  userId: string;
  gpaRecordId: string;
  courseName: string;
  creditHours: number;
  grade: string;
  gradePoints: number;
  qualityPoints: number;
  createdAt: string;
  updatedAt: string;
};

export type GpaRecord = {
  id: string;
  userId: string;
  semester: string;
  entries: GpaCourseEntry[];
  totalCredits: number;
  totalQualityPoints: number;
  semesterGpa: number | null;
  createdAt: string;
  updatedAt: string;
};

export type GpaTrendPoint = {
  semester: string;
  semesterGpa: number | null;
  cumulativeGpa: number | null;
  totalCredits: number;
};

export type GpaFormEntryValues = {
  courseName: string;
  creditHours: string;
  grade: string;
  gradePoints: string;
};

export type GpaFormValues = {
  semester: string;
  entries: GpaFormEntryValues[];
};

export type GpaFormErrors = Partial<Record<keyof GpaFormValues, string>>;

export type GpaActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: GpaFormErrors;
  values: GpaFormValues;
};
