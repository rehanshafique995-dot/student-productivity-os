import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";
import type { Note, NoteFilters } from "@/lib/notes/types";
import type { ValidatedNoteInput } from "@/lib/notes/validation";

type NoteRow = {
  id: string;
  user_id: string;
  course_id: string | null;
  title: string;
  content: string;
  tags: string;
  is_pinned: number;
  created_at: string;
  updated_at: string;
  course_name: string | null;
  course_code: string | null;
  course_color: string | null;
};

export async function getNotesForCurrentUser(filters: NoteFilters = {}) {
  const user = await getCurrentDatabaseUser();
  const conditions = ["n.user_id = ?"];
  const params: string[] = [user.id];

  if (filters.courseId) {
    conditions.push("n.course_id = ?");
    params.push(filters.courseId);
  }

  if (filters.query) {
    conditions.push("(LOWER(n.title) LIKE ? OR LOWER(n.content) LIKE ?)");
    const query = `%${filters.query.toLowerCase()}%`;
    params.push(query, query);
  }

  const rows = getDatabase()
    .prepare(
      `SELECT
        n.*,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM notes n
      LEFT JOIN courses c
        ON c.id = n.course_id
        AND c.user_id = n.user_id
      WHERE ${conditions.join(" AND ")}
      ORDER BY
        n.is_pinned DESC,
        n.updated_at DESC,
        n.created_at DESC`
    )
    .all(...params) as NoteRow[];

  return rows.map(mapNoteRow);
}

export async function getNoteForCurrentUser(noteId: string) {
  const user = await getCurrentDatabaseUser();
  const row = getDatabase()
    .prepare(
      `SELECT
        n.*,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM notes n
      LEFT JOIN courses c
        ON c.id = n.course_id
        AND c.user_id = n.user_id
      WHERE n.id = ? AND n.user_id = ?`
    )
    .get(noteId, user.id) as NoteRow | undefined;

  return row ? mapNoteRow(row) : null;
}

export async function createNoteForCurrentUser(input: ValidatedNoteInput) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  const now = new Date().toISOString();
  const noteId = createId();

  getDatabase()
    .prepare(
      `INSERT INTO notes (
        id,
        user_id,
        course_id,
        title,
        content,
        tags,
        is_pinned,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      noteId,
      user.id,
      input.courseId,
      input.title,
      input.content,
      JSON.stringify(input.tags),
      0,
      now,
      now
    );

  return noteId;
}

export async function updateNoteForCurrentUser(
  noteId: string,
  input: ValidatedNoteInput
) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  const result = getDatabase()
    .prepare(
      `UPDATE notes
        SET course_id = ?,
          title = ?,
          content = ?,
          tags = ?,
          updated_at = ?
        WHERE id = ? AND user_id = ?`
    )
    .run(
      input.courseId,
      input.title,
      input.content,
      JSON.stringify(input.tags),
      new Date().toISOString(),
      noteId,
      user.id
    );

  return result.changes > 0;
}

export async function deleteNoteForCurrentUser(noteId: string) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare("DELETE FROM notes WHERE id = ? AND user_id = ?")
    .run(noteId, user.id);

  return result.changes > 0;
}

export async function toggleNotePinnedForCurrentUser(noteId: string) {
  const user = await getCurrentDatabaseUser();
  const db = getDatabase();
  const row = db
    .prepare("SELECT is_pinned FROM notes WHERE id = ? AND user_id = ?")
    .get(noteId, user.id) as { is_pinned: number } | undefined;

  if (!row) {
    return false;
  }

  db.prepare(
    `UPDATE notes
      SET is_pinned = ?,
        updated_at = ?
      WHERE id = ? AND user_id = ?`
  ).run(row.is_pinned ? 0 : 1, new Date().toISOString(), noteId, user.id);

  return true;
}

function assertCourseBelongsToUser(courseId: string, userId: string) {
  const course = getDatabase()
    .prepare("SELECT id FROM courses WHERE id = ? AND user_id = ?")
    .get(courseId, userId);

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }
}

function mapNoteRow(row: NoteRow): Note {
  return {
    id: row.id,
    userId: row.user_id,
    courseId: row.course_id,
    title: row.title,
    content: row.content,
    tags: parseStoredTags(row.tags),
    isPinned: row.is_pinned === 1,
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

function parseStoredTags(value: string) {
  try {
    const parsedValue: unknown = JSON.parse(value);

    if (Array.isArray(parsedValue)) {
      return parsedValue.filter((tag): tag is string => typeof tag === "string");
    }
  } catch {
    return [];
  }

  return [];
}
