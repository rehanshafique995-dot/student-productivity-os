import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";
import type { StudySession } from "@/lib/study-sessions/types";
import type { ValidatedStudySessionInput } from "@/lib/study-sessions/validation";

type StudySessionRow = {
  id: string;
  user_id: string;
  course_id: string | null;
  session_date: string;
  duration_minutes: number;
  focus_rating: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  course_name: string | null;
  course_code: string | null;
  course_color: string | null;
};

export async function getStudySessionsForCurrentUser() {
  const user = await getCurrentDatabaseUser();
  const rows = getDatabase()
    .prepare(
      `SELECT
        s.*,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM study_sessions s
      LEFT JOIN courses c
        ON c.id = s.course_id
        AND c.user_id = s.user_id
      WHERE s.user_id = ?
      ORDER BY s.session_date DESC, s.created_at DESC`
    )
    .all(user.id) as StudySessionRow[];

  return rows.map(mapStudySessionRow);
}

export async function createStudySessionForCurrentUser(
  input: ValidatedStudySessionInput
) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  const now = new Date().toISOString();
  const sessionId = createId();

  getDatabase()
    .prepare(
      `INSERT INTO study_sessions (
        id,
        user_id,
        course_id,
        session_date,
        duration_minutes,
        focus_rating,
        notes,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      sessionId,
      user.id,
      input.courseId,
      input.date,
      input.durationMinutes,
      input.focusRating,
      input.notes,
      now,
      now
    );

  return sessionId;
}

function assertCourseBelongsToUser(courseId: string, userId: string) {
  const course = getDatabase()
    .prepare("SELECT id FROM courses WHERE id = ? AND user_id = ?")
    .get(courseId, userId);

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }
}

function mapStudySessionRow(row: StudySessionRow): StudySession {
  return {
    id: row.id,
    userId: row.user_id,
    courseId: row.course_id,
    date: row.session_date,
    durationMinutes: row.duration_minutes,
    focusRating: row.focus_rating,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    course:
      row.course_id && row.course_name && row.course_code
        ? {
            id: row.course_id,
            courseName: row.course_name,
            courseCode: row.course_code,
            color: row.course_color
          }
        : null
  };
}
