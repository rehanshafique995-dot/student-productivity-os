"use client";

import { useActionState, useState } from "react";

import { Button } from "@/components/ui/button";
import type { GpaActionState } from "@/lib/gpa/types";
import { initialGpaActionState } from "@/lib/gpa/validation";
import { cn } from "@/lib/utils";

type GpaRecordFormProps = {
  action: (
    previousState: GpaActionState,
    formData: FormData
  ) => Promise<GpaActionState>;
};

export function GpaRecordForm({ action }: GpaRecordFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialGpaActionState
  );
  const [rowCount, setRowCount] = useState(
    Math.max(2, state.values.entries.length)
  );
  const entryCount = Math.max(rowCount, state.values.entries.length);

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <div className="rounded-[16px] border border-destructive/25 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </div>
      ) : null}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="semester">
          Semester
        </label>
        <input
          className={cn(
            "h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18",
            state.errors?.semester &&
              "border-destructive/45 focus:border-destructive/55 focus:ring-destructive/15"
          )}
          defaultValue={state.values.semester}
          id="semester"
          name="semester"
          placeholder="Fall 2026"
          required
          type="text"
        />
        <FieldError error={state.errors?.semester} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-foreground">Course entries</p>
            <p className="text-xs leading-5 text-muted-foreground">
              Grade points use a 0.00-4.00 scale.
            </p>
          </div>
          <Button
            disabled={entryCount >= 12}
            onClick={() => setRowCount((count) => Math.min(count + 1, 12))}
            size="sm"
            type="button"
            variant="outline"
          >
            Add Row
          </Button>
        </div>
        <FieldError error={state.errors?.entries} />

        <div className="space-y-3">
          {Array.from({ length: entryCount }).map((_, index) => {
            const entry = state.values.entries[index] ?? {
              courseName: "",
              creditHours: "",
              grade: "",
              gradePoints: ""
            };

            return (
              <div
                className="grid gap-3 rounded-[16px] border border-border bg-accent/35 p-3 sm:grid-cols-[minmax(0,1.4fr)_0.62fr_0.62fr_0.72fr]"
                key={index}
              >
                <CourseEntryField
                  label="Course"
                  name="courseName"
                  placeholder="Organic Chemistry"
                  value={entry.courseName}
                />
                <CourseEntryField
                  label="Credits"
                  min={1}
                  name="creditHours"
                  placeholder="3"
                  type="number"
                  value={entry.creditHours}
                />
                <CourseEntryField
                  label="Grade"
                  name="grade"
                  placeholder="A"
                  value={entry.grade}
                />
                <CourseEntryField
                  label="Points"
                  max={4}
                  min={0}
                  name="gradePoints"
                  placeholder="4.00"
                  step="0.01"
                  type="number"
                  value={entry.gradePoints}
                />
              </div>
            );
          })}
        </div>
      </div>

      <Button className="w-full sm:w-auto" disabled={isPending} type="submit">
        {isPending ? "Creating..." : "Create GPA Record"}
      </Button>
    </form>
  );
}

type CourseEntryFieldProps = {
  label: string;
  name: "courseName" | "creditHours" | "grade" | "gradePoints";
  value: string;
  placeholder?: string;
  type?: "text" | "number";
  min?: number;
  max?: number;
  step?: string;
};

function CourseEntryField({
  label,
  name,
  value,
  placeholder,
  type = "text",
  min,
  max,
  step
}: CourseEntryFieldProps) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
        {label}
      </span>
      <input
        className="h-10 w-full rounded-[12px] border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18"
        defaultValue={value}
        max={max}
        min={min}
        name={name}
        placeholder={placeholder}
        step={step}
        type={type}
      />
    </label>
  );
}

function FieldError({ error }: { error?: string }) {
  return error ? (
    <p className="text-xs font-medium text-destructive">{error}</p>
  ) : null;
}
