import type { StudentProfile, ThemePreference } from "@/lib/auth/student-profile";
import { themePreferences } from "@/lib/auth/student-profile";
import type {
  SettingsActionState,
  SettingsFormErrors,
  SettingsFormValues
} from "@/lib/settings/types";

export function getInitialSettingsActionState(
  profile: StudentProfile
): SettingsActionState {
  return {
    status: "idle",
    values: profileToSettingsFormValues(profile)
  };
}

export type ValidatedSettingsInput = {
  fullName: string | null;
  university: string | null;
  degree: string | null;
  semester: string | null;
  themePreference: ThemePreference;
};

export function getSettingsFormValues(formData: FormData): SettingsFormValues {
  return {
    fullName: getString(formData, "fullName"),
    university: getString(formData, "university"),
    degree: getString(formData, "degree"),
    semester: getString(formData, "semester"),
    themePreference: normalizeThemePreference(getString(formData, "themePreference"))
  };
}

export function validateSettingsForm(values: SettingsFormValues) {
  const errors: SettingsFormErrors = {};

  if (values.fullName && values.fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (values.fullName.length > 100) {
    errors.fullName = "Full name must be 100 characters or fewer.";
  }

  if (values.university.length > 120) {
    errors.university = "University must be 120 characters or fewer.";
  }

  if (values.degree.length > 120) {
    errors.degree = "Degree must be 120 characters or fewer.";
  }

  if (values.semester.length > 40) {
    errors.semester = "Semester must be 40 characters or fewer.";
  }

  if (!themePreferences.includes(values.themePreference)) {
    errors.themePreference = "Choose a valid theme preference.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false as const,
      errors
    };
  }

  return {
    ok: true as const,
    data: {
      fullName: nullableString(values.fullName),
      university: nullableString(values.university),
      degree: nullableString(values.degree),
      semester: nullableString(values.semester),
      themePreference: values.themePreference
    } satisfies ValidatedSettingsInput
  };
}

function profileToSettingsFormValues(profile: StudentProfile): SettingsFormValues {
  return {
    fullName: profile.fullName ?? "",
    university: profile.university ?? "",
    degree: profile.degree ?? "",
    semester: profile.defaultSemester ?? "",
    themePreference: profile.themePreference
  };
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function nullableString(value: string) {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}

function normalizeThemePreference(value: string): ThemePreference {
  return themePreferences.includes(value as ThemePreference)
    ? (value as ThemePreference)
    : "SYSTEM";
}
