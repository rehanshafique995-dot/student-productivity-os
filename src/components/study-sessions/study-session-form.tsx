"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type { Course } from "@/lib/courses/types";
import type {
  StudySessionActionState,
  StudySessionFormValues
} from "@/lib/study-sessions/types";
import { initialStudySessionActionState } from "@/lib/study-sessions/validation";
import { cn } from "@/lib/utils";

type StudySessionFormProps = {
  action: (
    previousState: StudySessionActionState,
    formData: FormData
  ) => Promise<StudySessionActionState>;
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
};

export function StudySessionForm({ action, courses }: StudySessionFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    ...initialStudySessionActionState
  });
  const values = state.values;

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <div className="rounded-[16px] border border-destructive/25 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </div>
      ) : null}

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

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          error={state.errors?.date}
          label="Date"
          name="date"
          required
          type="datetime-local"
          value={values.date}
        />

        <FormField
          error={state.errors?.durationMinutes}
          label="Duration"
          min={1}
          name="durationMinutes"
          placeholder="90"
          required
          type="number"
          value={values.durationMinutes}
        />
      </div>

      <SelectField
        error={state.errors?.focusRating}
        label="Focus Rating"
        name="focusRating"
        options={[
          { value: "", label: "Not rated" },
          { value: "5", label: "5 - Deep focus" },
          { value: "4", label: "4 - Strong focus" },
          { value: "3", label: "3 - Steady" },
          { value: "2", label: "2 - Distracted" },
          { value: "1", label: "1 - Tough session" }
        ]}
        value={values.focusRating}
      />

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="notes">
          Notes
        </label>
        <textarea
          className={cn(
            "min-h-28 w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18",
            state.errors?.notes &&
              "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
          )}
          defaultValue={values.notes}
          id="notes"
          name="notes"
          placeholder="What did you study? What should future-you remember?"
        />
        <FieldError error={state.errors?.notes} />
      </div>

      <Button className="w-full sm:w-auto" disabled={isPending} type="submit">
        {isPending ? "Logging..." : "Log Study Session"}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  error?: string;
  label: string;
  name: keyof StudySessionFormValues;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "number" | "datetime-local";
  value: string;
  min?: number;
};

function FormField({
  error,
  label,
  name,
  placeholder,
  required = false,
  type = "text",
  value,
  min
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
        type={type}
      />
      <FieldError error={error} />
    </div>
  );
}

type SelectFieldProps = {
  error?: string;
  label: string;
  name: keyof StudySessionFormValues;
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
