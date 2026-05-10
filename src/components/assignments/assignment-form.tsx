"use client";

import { useActionState } from "react";

import {
  getPriorityLabel,
  getStatusLabel
} from "@/components/assignments/assignment-badges";
import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type {
  AssignmentActionState,
  AssignmentFormValues
} from "@/lib/assignments/types";
import {
  assignmentPriorities,
  assignmentStatuses
} from "@/lib/assignments/types";
import { initialAssignmentActionState } from "@/lib/assignments/validation";
import type { Course } from "@/lib/courses/types";
import { cn } from "@/lib/utils";

type AssignmentFormProps = {
  action: (
    previousState: AssignmentActionState,
    formData: FormData
  ) => Promise<AssignmentActionState>;
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
  submitLabel: string;
  pendingLabel: string;
  initialValues?: AssignmentFormValues;
};

export function AssignmentForm({
  action,
  courses,
  submitLabel,
  pendingLabel,
  initialValues
}: AssignmentFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    ...initialAssignmentActionState,
    values: initialValues ?? initialAssignmentActionState.values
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
        placeholder="Research paper outline"
        required
        value={values.title}
      />

      <div className="grid gap-4 sm:grid-cols-2">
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

        <FormField
          error={state.errors?.dueDate}
          label="Due date"
          name="dueDate"
          required
          type="datetime-local"
          value={values.dueDate}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField
          error={state.errors?.priority}
          label="Priority"
          name="priority"
          options={assignmentPriorities.map((priority) => ({
            value: priority,
            label: getPriorityLabel(priority)
          }))}
          value={values.priority}
        />

        <SelectField
          error={state.errors?.status}
          label="Status"
          name="status"
          options={assignmentStatuses.map((status) => ({
            value: status,
            label: getStatusLabel(status)
          }))}
          value={values.status}
        />

        <FormField
          error={state.errors?.marksWeight}
          label="Marks weight"
          min={0}
          name="marksWeight"
          placeholder="15"
          step="0.01"
          type="number"
          value={values.marksWeight}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="description">
          Description
        </label>
        <textarea
          className="min-h-28 w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18"
          defaultValue={values.description}
          id="description"
          name="description"
          placeholder="Optional instructions, rubric notes, or submission details."
        />
        <FieldError error={state.errors?.description} />
      </div>

      <Button className="w-full sm:w-auto" disabled={isPending} type="submit">
        {isPending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  error?: string;
  label: string;
  name: keyof AssignmentFormValues;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "number" | "datetime-local";
  value: string;
  min?: number;
  step?: string;
};

function FormField({
  error,
  label,
  name,
  placeholder,
  required = false,
  type = "text",
  value,
  min,
  step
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
        min={min}
        name={name}
        placeholder={placeholder}
        required={required}
        step={step}
        type={type}
      />
      <FieldError error={error} />
    </div>
  );
}

type SelectFieldProps = {
  error?: string;
  label: string;
  name: keyof AssignmentFormValues;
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
