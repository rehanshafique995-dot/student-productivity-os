"use client";

import { useActionState, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type {
  CourseActionState,
  CourseFormErrors,
  CourseFormValues
} from "@/lib/courses/types";
import {
  COURSE_COLORS,
  initialCourseActionState
} from "@/lib/courses/validation";
import { cn } from "@/lib/utils";

type CourseFormProps = {
  action: (
    previousState: CourseActionState,
    formData: FormData
  ) => Promise<CourseActionState>;
  submitLabel: string;
  pendingLabel: string;
  initialValues?: CourseFormValues;
};

export function CourseForm({
  action,
  submitLabel,
  pendingLabel,
  initialValues
}: CourseFormProps) {
  const [state, formAction, isPending] = useActionState(action, {
    ...initialCourseActionState,
    values: initialValues ?? initialCourseActionState.values
  });
  const values = state.values;
  const [selectedColor, setSelectedColor] = useState(values.color);

  useEffect(() => {
    setSelectedColor(values.color);
  }, [values.color]);

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <div className="rounded-[16px] border border-destructive/25 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          error={state.errors?.courseName}
          label="Course name"
          name="courseName"
          placeholder="Introduction to Psychology"
          required
          value={values.courseName}
        />
        <FormField
          error={state.errors?.courseCode}
          label="Course code"
          name="courseCode"
          placeholder="PSY 101"
          required
          value={values.courseCode}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
        <FormField
          error={state.errors?.instructorName}
          label="Instructor"
          name="instructorName"
          placeholder="Dr. Rivera"
          value={values.instructorName}
        />
        <FormField
          error={state.errors?.creditHours}
          inputMode="numeric"
          label="Credit hours"
          min={1}
          name="creditHours"
          placeholder="3"
          required
          type="number"
          value={values.creditHours}
        />
      </div>

      <FormField
        error={state.errors?.semester}
        label="Semester"
        name="semester"
        placeholder="Spring 2026"
        required
        value={values.semester}
      />

      <ColorField
        error={state.errors?.color}
        onColorChange={setSelectedColor}
        selectedColor={selectedColor}
      />

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="description">
          Description
        </label>
        <textarea
          className="min-h-28 w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18"
          defaultValue={values.description}
          id="description"
          name="description"
          placeholder="Optional notes about schedule, labs, office hours, or course goals."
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
  name: keyof CourseFormValues;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "number";
  value: string;
  inputMode?: "numeric";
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
  inputMode,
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
        inputMode={inputMode}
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

function ColorField({
  error,
  onColorChange,
  selectedColor
}: {
  error?: CourseFormErrors["color"];
  onColorChange: (color: string) => void;
  selectedColor: string;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-foreground">Course color</legend>
      <div className="flex flex-wrap gap-2">
        {COURSE_COLORS.map((color, index) => {
          const isSelected = selectedColor === color;
          const inputId = `course-color-${index}`;

          return (
          <label
            className={cn(
              "relative flex size-11 cursor-pointer items-center justify-center rounded-[16px] border border-slate-200/80 bg-white/70 shadow-[0_16px_38px_-32px_rgba(15,23,42,0.42)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-white focus-within:ring-2 focus-within:ring-ring/25 dark:border-white/[0.12] dark:bg-white/[0.06] dark:hover:border-[#60A5FA]/45 dark:hover:bg-white/[0.1]",
              isSelected &&
                "border-blue-500 shadow-[0_18px_44px_-28px_rgba(96,165,250,0.78)] ring-2 ring-blue-500/20 dark:border-[#60A5FA] dark:ring-[#60A5FA]/24"
            )}
            key={color}
            style={{ color }}
            title={`Select course color ${index + 1}`}
          >
            <input
              className="sr-only"
              checked={isSelected}
              id={inputId}
              name="color"
              onChange={() => onColorChange(color)}
              type="radio"
              value={color}
            />
            <span
              className="size-6 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
              style={{ backgroundColor: color }}
            />
            {isSelected ? (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-blue-500 text-white shadow-[0_10px_22px_-14px_rgba(37,99,235,0.9)] dark:bg-[#60A5FA] dark:text-[#050816]">
                <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 24 24">
                  <path
                    d="m5.75 12.5 4 4 8.5-9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                  />
                </svg>
              </span>
            ) : null}
          </label>
          );
        })}
      </div>
      <FieldError error={error} />
    </fieldset>
  );
}

function FieldError({ error }: { error?: string }) {
  return error ? (
    <p className="text-xs font-medium text-destructive">{error}</p>
  ) : null;
}
