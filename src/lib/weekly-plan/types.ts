import type { Assignment } from "@/lib/assignments/types";
import type { Course } from "@/lib/courses/types";

export const weeklyPlanItemStatuses = ["planned", "completed"] as const;

export type WeeklyPlanItemStatus = (typeof weeklyPlanItemStatuses)[number];

export type WeeklyPlanItem = {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  dayOfWeek: number;
  plannedDate: string;
  courseId: string | null;
  assignmentId: string | null;
  status: WeeklyPlanItemStatus;
  createdAt: string;
  updatedAt: string;
  course: Pick<Course, "id" | "courseName" | "courseCode" | "color"> | null;
  assignment: Pick<Assignment, "id" | "title" | "dueDate" | "status"> | null;
};

export type WeekDay = {
  dayOfWeek: number;
  dateKey: string;
  label: string;
  shortLabel: string;
  displayDate: string;
};

export type WeeklyPlanFormValues = {
  title: string;
  description: string;
  plannedDate: string;
  courseId: string;
  assignmentId: string;
  status: WeeklyPlanItemStatus;
};

export type WeeklyPlanFormErrors = Partial<
  Record<keyof WeeklyPlanFormValues, string>
>;

export type WeeklyPlanActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: WeeklyPlanFormErrors;
  values: WeeklyPlanFormValues;
};
