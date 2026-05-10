"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type { Assignment } from "@/lib/assignments/types";
import type { Course } from "@/lib/courses/types";
import type {
  WeekDay,
  WeeklyPlanActionState,
  WeeklyPlanFormValues
} from "@/lib/weekly-plan/types";
import { initialWeeklyPlanActionState } from "@/lib/weekly-plan/validation";
import { cn } from "@/lib/utils";

type WeeklyPlanFormProps = {
  action: (
    previousState: WeeklyPlanActionState,
    formData: FormData
  ) => Promise<WeeklyPlanActionState>;
  assignments: Pick<Assignment, "id" | "title" | "dueDate">[];
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
  days: WeekDay[];
};

export function WeeklyPlanForm({
  action,
  assignments,
  courses,
  days
}: WeeklyPlanFormProps) {
  const defaultValues = {
    ...initialWeeklyPlanActionState.values,
    plannedDate: days[0]?.dateKey ?? ""
  };
  const [state, formAction, isPending] = useActionState(action, {
    ...initialWeeklyPlanActionState,
    values: defaultValues
  });
  const values = state.values;

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <div className="rounded-[16px] border border-destructive/25 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </div>
      ) : null}

      <FormField
        error={state.errors?.title}
        label="Title"
        name="title"
        placeholder="Review lecture notes"
        required
        value={values.title}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          error={state.errors?.plannedDate}
          label="Day"
          name="plannedDate"
          options={days.map((day) => ({
            value: day.dateKey,
            label: `${day.label} - ${day.displayDate}`
          }))}
          value={values.plannedDate}
        />

        <SelectField
          error={state.errors?.status}
          label="Status"
          name="status"
          options={[
            { value: "planned", label: "Planned" },
            { value: "completed", label: "Completed" }
          ]}
          value={values.status}
        />
      </div>

      <SelectField
        error={state.errors?.courseId}
        label="Course"
        name="courseId"
        options={[
          { value: "", label: "No course" },
          ...courses.map((course) => ({
            value: course.id,
            label: `${course.courseCode} - ${course.courseName}`
          }))
        ]}
        value={values.courseId}
      />

      <SelectField
        error={state.errors?.assignmentId}
        label="Assignment"
        name="assignmentId"
        options={[
          { value: "", label: "No assignment" },
          ...assignments.map((assignment) => ({
            value: assignment.id,
            label: assignment.title
          }))
        ]}
        value={values.assignmentId}
      />

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="description">
          Description
        </label>
        <textarea
          className={cn(
            "min-h-24 w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18",
            state.errors?.description &&
              "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
          )}
          defaultValue={values.description}
          id="description"
          name="description"
          placeholder="Optional detail, reading range, or reminder."
        />
        <FieldError error={state.errors?.description} />
      </div>

      <Button className="w-full sm:w-auto" disabled={isPending} type="submit">
        {isPending ? "Adding..." : "Add Plan Item"}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  error?: string;
  label: string;
  name: keyof WeeklyPlanFormValues;
  placeholder?: string;
  required?: boolean;
  value: string;
};

function FormField({
  error,
  label,
  name,
  placeholder,
  required = false,
  value
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={name}>
        {label}
      </label>
      <input
        className={cn(
          "h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18",
          error && "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
        )}
        defaultValue={value}
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        type="text"
      />
      <FieldError error={error} />
    </div>
  );
}

type SelectFieldProps = {
  error?: string;
  label: string;
  name: keyof WeeklyPlanFormValues;
  options: DashboardSelectOption[];
  value: string;
};

function SelectField({ error, label, name, options, value }: SelectFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-foreground" htmlFor={name}>
        {label}
      </label>
      <DashboardSelect
        hasError={Boolean(error)}
        id={name}
        name={name}
        options={options}
        value={value}
      />
      <FieldError error={error} />
    </div>
  );
}

function FieldError({ error }: { error?: string }) {
  return error ? (
    <p className="text-xs font-medium text-destructive">{error}</p>
  ) : null;
}
