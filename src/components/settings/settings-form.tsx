"use client";

import { useActionState } from "react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardSelect } from "@/components/ui/dashboard-select";
import { updateSettingsAction } from "@/lib/settings/actions";
import type { SettingsActionState, SettingsFormValues } from "@/lib/settings/types";
import { cn } from "@/lib/utils";

type SettingsFormProps = {
  initialState: SettingsActionState;
};

export function SettingsForm({ initialState }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateSettingsAction,
    initialState
  );
  const { setTheme } = useTheme();
  const values = state.values;

  return (
    <form action={formAction} className="space-y-6">
      {state.status === "success" && state.message ? (
        <div className="rounded-[16px] border border-success/25 bg-success/10 px-4 py-3 text-sm font-medium text-success">
          {state.message}
        </div>
      ) : null}

      {state.status === "error" && state.message ? (
        <div className="rounded-[16px] border border-destructive/25 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
          {state.message}
        </div>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            This name is used inside Student Productivity OS. Account identity
            still comes from your sign-in provider.
          </p>
        </CardHeader>
        <CardContent>
          <FormField
            error={state.errors?.fullName}
            label="Full name"
            name="fullName"
            placeholder="Riley Brown"
            value={values.fullName}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Academic Information</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Optional details that help personalize planning and future academic
            summaries.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <FormField
            error={state.errors?.university}
            label="University"
            name="university"
            placeholder="North Valley University"
            value={values.university}
          />
          <FormField
            error={state.errors?.degree}
            label="Degree"
            name="degree"
            placeholder="B.S. Computer Science"
            value={values.degree}
          />
          <FormField
            error={state.errors?.semester}
            label="Current semester"
            name="semester"
            placeholder="Fall 2026"
            value={values.semester}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Theme preference uses the existing light, dark, and system theme
            support.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <label
              className="text-sm font-semibold text-foreground"
              htmlFor="themePreference"
            >
              Theme preference
            </label>
            <DashboardSelect
              hasError={Boolean(state.errors?.themePreference)}
              id="themePreference"
              name="themePreference"
              onValueChange={(value) => setTheme(toNextTheme(value))}
              options={[
                {
                  value: "SYSTEM",
                  label: "System",
                  description: "Follow your device preference"
                },
                {
                  value: "LIGHT",
                  label: "Light",
                  description: "Use the bright workspace theme"
                },
                {
                  value: "DARK",
                  label: "Dark",
                  description: "Use the deep navy workspace theme"
                }
              ]}
              value={values.themePreference}
            />
            <FieldError error={state.errors?.themePreference} />
          </div>
        </CardContent>
      </Card>

      <Button disabled={isPending} type="submit">
        {isPending ? "Saving..." : "Save Settings"}
      </Button>
    </form>
  );
}

type FormFieldProps = {
  error?: string;
  label: string;
  name: keyof SettingsFormValues;
  placeholder?: string;
  value: string;
};

function FormField({ error, label, name, placeholder, value }: FormFieldProps) {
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
        type="text"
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

function toNextTheme(value: string) {
  if (value === "LIGHT") {
    return "light";
  }

  if (value === "DARK") {
    return "dark";
  }

  return "system";
}
