import type { ThemePreference } from "@/lib/auth/student-profile";

export type SettingsFormValues = {
  fullName: string;
  university: string;
  degree: string;
  semester: string;
  themePreference: ThemePreference;
};

export type SettingsFormErrors = Partial<Record<keyof SettingsFormValues, string>>;

export type SettingsActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: SettingsFormErrors;
  values: SettingsFormValues;
};
