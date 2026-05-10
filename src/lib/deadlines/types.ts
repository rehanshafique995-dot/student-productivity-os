export const deadlineTypes = ["assignment", "quiz", "exam", "project", "personal"] as const;
export const manualDeadlineTypes = ["quiz", "exam", "project", "personal"] as const;

export type DeadlineType = (typeof deadlineTypes)[number];
export type ManualDeadlineType = (typeof manualDeadlineTypes)[number];
export type DeadlineSource = "assignment" | "manual";

export type Deadline = {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  dueDate: string;
  type: DeadlineType;
  source: DeadlineSource;
  isCompleted: boolean;
  course: {
    id: string;
    courseName: string;
    courseCode: string;
    color: string | null;
  } | null;
  assignmentId: string | null;
};

export type ManualDeadlineFormValues = {
  title: string;
  description: string;
  dueDate: string;
  type: ManualDeadlineType;
};

export type ManualDeadlineFormErrors = Partial<
  Record<keyof ManualDeadlineFormValues, string>
>;

export type ManualDeadlineActionState = {
  status: "idle" | "error";
  message?: string;
  errors?: ManualDeadlineFormErrors;
  values: ManualDeadlineFormValues;
};

export type CalendarDay = {
  date: Date;
  key: string;
  label: string;
  isToday: boolean;
  isCurrentMonth: boolean;
  deadlines: Deadline[];
};
