import type { Course } from "@/lib/courses/types";

export type Note = {
  id: string;
  userId: string;
  courseId: string | null;
  title: string;
  content: string;
  tags: string[];
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  course: Pick<Course, "id" | "courseName" | "courseCode" | "color"> | null;
};

export type NoteFilters = {
  query?: string;
  courseId?: string;
};

export type NoteFormValues = {
  title: string;
  content: string;
  tags: string;
  courseId: string;
};

export type NoteFormErrors = Partial<Record<keyof NoteFormValues, string>>;

export type NoteActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: NoteFormErrors;
  values: NoteFormValues;
};
