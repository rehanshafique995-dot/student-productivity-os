import type { Course } from "@/lib/courses/types";

export const assignmentPriorities = ["low", "medium", "high"] as const;
export const assignmentStatuses = ["pending", "in_progress", "completed"] as const;

export type AssignmentPriority = (typeof assignmentPriorities)[number];
export type AssignmentStatus = (typeof assignmentStatuses)[number];

export type Assignment = {
  id: string;
  userId: string;
  courseId: string | null;
  title: string;
  description: string | null;
  dueDate: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  marksWeight: number | null;
  createdAt: string;
  updatedAt: string;
  course: Pick<Course, "id" | "courseName" | "courseCode" | "color"> | null;
};

export type AssignmentFilters = {
  courseId?: string;
  status?: AssignmentStatus;
  priority?: AssignmentPriority;
};

export type AssignmentFormValues = {
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  marksWeight: string;
};

export type AssignmentFormErrors = Partial<Record<keyof AssignmentFormValues, string>>;

export type AssignmentActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: AssignmentFormErrors;
  values: AssignmentFormValues;
};
