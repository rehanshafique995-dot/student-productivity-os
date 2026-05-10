import {
  type DatabaseUser,
  getCurrentDatabaseUser
} from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";

export const themePreferences = ["SYSTEM", "LIGHT", "DARK"] as const;

export type ThemePreference = (typeof themePreferences)[number];

export type StudentProfile = {
  id: string;
  userId: string;
  clerkUserId: string;
  email: string | null;
  fullName: string | null;
  university: string | null;
  degree: string | null;
  defaultSemester: string | null;
  themePreference: ThemePreference;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
};

type ProfileRow = {
  id: string;
  user_id: string;
  full_name: string | null;
  university: string | null;
  degree: string | null;
  default_semester: string | null;
  theme_preference: ThemePreference;
  onboarding_completed: number;
  created_at: string;
  updated_at: string;
};

export async function getOrCreateStudentProfile() {
  const user = await getCurrentDatabaseUser();

  return getProfileForUser(user);
}

async function getProfileForUser(user: DatabaseUser): Promise<StudentProfile> {
  const db = getDatabase();
  const existingProfile = db
    .prepare("SELECT * FROM profiles WHERE user_id = ?")
    .get(user.id) as ProfileRow | undefined;

  if (existingProfile) {
    return mapProfileRow(existingProfile, user);
  }

  const now = new Date().toISOString();
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ") || null;
  const profileId = createId();

  db.prepare(
    `INSERT INTO profiles (
      id,
      user_id,
      full_name,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?)`
  ).run(profileId, user.id, fullName, now, now);

  return mapProfileRow(
    {
      id: profileId,
      user_id: user.id,
      full_name: fullName,
      university: null,
      degree: null,
      default_semester: null,
      theme_preference: "SYSTEM",
      onboarding_completed: 0,
      created_at: now,
      updated_at: now
    },
    user
  );
}

function mapProfileRow(row: ProfileRow, user: DatabaseUser): StudentProfile {
  return {
    id: row.id,
    userId: row.user_id,
    clerkUserId: user.clerkUserId,
    email: user.email,
    fullName: row.full_name,
    university: row.university,
    degree: row.degree,
    defaultSemester: row.default_semester,
    themePreference: row.theme_preference,
    onboardingCompleted: row.onboarding_completed === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
