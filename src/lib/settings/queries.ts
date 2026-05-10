import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { getDatabase } from "@/lib/db/sqlite";
import type { ValidatedSettingsInput } from "@/lib/settings/validation";

export async function updateSettingsForCurrentUser(
  input: ValidatedSettingsInput
) {
  const user = await getCurrentDatabaseUser();
  const now = new Date().toISOString();
  const onboardingCompleted =
    input.fullName || input.university || input.degree || input.semester ? 1 : 0;

  const result = getDatabase()
    .prepare(
      `UPDATE profiles
        SET full_name = ?,
          university = ?,
          degree = ?,
          default_semester = ?,
          theme_preference = ?,
          onboarding_completed = ?,
          updated_at = ?
        WHERE user_id = ?`
    )
    .run(
      input.fullName,
      input.university,
      input.degree,
      input.semester,
      input.themePreference,
      onboardingCompleted,
      now,
      user.id
    );

  return result.changes > 0;
}
