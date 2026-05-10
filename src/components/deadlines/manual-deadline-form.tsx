"use client";

import { useActionState } from "react";

import { getDeadlineTypeLabel } from "@/components/deadlines/deadline-badges";
import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type {
  ManualDeadlineActionState,
  ManualDeadlineFormValues
} from "@/lib/deadlines/types";
import { manualDeadlineTypes } from "@/lib/deadlines/types";
import { initialManualDeadlineActionState } from "@/lib/deadlines/validation";
import { cn } from "@/lib/utils";

type ManualDeadlineFormProps = {
  action: (
    previousState: ManualDeadlineActionState,
    formData: FormData
  ) => Promise<ManualDeadlineActionState>;
};

export function ManualDeadlineForm({ action }: ManualDeadlineFormProps) {
  const [state, formAction, isPending] = useActionState(
    action,
    initialManualDeadlineActionState
  );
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
        placeholder="Midterm exam"
        required
        value={values.title}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        <FormField
          error={state.errors?.dueDate}
          label="Due date"
          name="dueDate"
          required
          type="datetime-local"
          value={values.dueDate}
        />
        <SelectField
          error={state.errors?.type}
          label="Type"
          name="type"
          options={manualDeadlineTypes.map((type) => ({
            value: type,
            label: getDeadlineTypeLabel(type)
          }))}
          value={values.type}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground" htmlFor="description">
          Description
        </label>
        <textarea
          className="min-h-24 w-full resize-y rounded-[14px] border border-border bg-background px-3.5 py-3 text-sm leading-6 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18"
          defaultValue={values.description}
          id="description"
          name="description"
          placeholder="Optional notes, location, or preparation details."
        />
        <FieldError error={state.errors?.description} />
      </div>

      <Button className="w-full sm:w-auto" disabled={isPending} type="submit">
        {isPending ? "Creating..." : "Create Deadline"}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  error?: string;
  label: string;
  name: keyof ManualDeadlineFormValues;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "datetime-local";
  value: string;
};

function FormField({
  error,
  label,
  name,
  placeholder,
  required = false,
  type = "text",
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
        type={type}
      />
      <FieldError error={error} />
    </div>
  );
}

type SelectFieldProps = {
  error?: string;
  label: string;
  name: keyof ManualDeadlineFormValues;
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
