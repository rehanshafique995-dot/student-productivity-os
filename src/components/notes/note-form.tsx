"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type { Course } from "@/lib/courses/types";
import type { NoteActionState, NoteFormValues } from "@/lib/notes/types";
import { initialNoteActionState } from "@/lib/notes/validation";
import { cn } from "@/lib/utils";

type NoteFormProps = {
  action: (
    previousState: NoteActionState,
    formData: FormData
  ) => Promise<NoteActionState>;
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
  submitLabel: string;
  pendingLabel: string;
  initialValues?: NoteFormValues;
  variant?: "compact" | "editor";
};

export function NoteForm({
  action,
  courses,
  submitLabel,
  pendingLabel,
  initialValues,
  variant = "compact"
}: NoteFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    ...initialNoteActionState,
    values: initialValues ?? initialNoteActionState.values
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
        placeholder="Lecture summary, exam formula sheet..."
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
          error={state.errors?.tags}
          label="Tags"
          name="tags"
          placeholder="lecture, review, formulas"
          value={values.tags}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="content">
          Content
        </label>
        <textarea
          className={cn(
            "w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18",
            variant === "editor" ? "min-h-[30rem]" : "min-h-44",
            state.errors?.content &&
              "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
          )}
          defaultValue={values.content}
          id="content"
          name="content"
          placeholder="Capture the important idea, example, proof, summary, or study cue."
          required
        />
        <FieldError error={state.errors?.content} />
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
  name: keyof NoteFormValues;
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
  name: keyof NoteFormValues;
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
