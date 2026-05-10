import type { Course } from "@/lib/courses/types";

export type StudySession = {
  id: string;
  userId: string;
  courseId: string | null;
  date: string;
  durationMinutes: number;
  focusRating: number | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  course: Pick<Course, "id" | "courseName" | "courseCode" | "color"> | null;
};

export type StudySessionFormValues = {
  courseId: string;
  date: string;
  durationMinutes: string;
  focusRating: string;
  notes: string;
};

export type StudySessionFormErrors = Partial<
  Record<keyof StudySessionFormValues, string>
>;

export type StudySessionActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: StudySessionFormErrors;
  values: StudySessionFormValues;
};

export type StudyDaySummary = {
  dateKey: string;
  dayLabel: string;
  minutes: number;
  hours: number;
};

export type StudyCourseSummary = {
  courseId: string | null;
  courseName: string;
  courseCode: string | null;
  color: string;
  minutes: number;
  hours: number;
};

export type WeeklyStudySummary = {
  weekStart: Date;
  weekEnd: Date;
  sessions: StudySession[];
  dayTotals: StudyDaySummary[];
  courseTotals: StudyCourseSummary[];
  totalMinutes: number;
  totalHours: number;
  sessionCount: number;
  averageFocus: number | null;
  topCourseLabel: string;
};
