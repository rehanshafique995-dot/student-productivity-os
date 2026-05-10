import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import type { Assignment, AssignmentFilters } from "@/lib/assignments/types";
import type { ValidatedAssignmentInput } from "@/lib/assignments/validation";
import { createId, getDatabase } from "@/lib/db/sqlite";

type AssignmentRow = {
  id: string;
  user_id: string;
  course_id: string | null;
  title: string;
  description: string | null;
  due_date: string;
  priority: Assignment["priority"];
  status: Assignment["status"];
  marks_weight: number | null;
  created_at: string;
  updated_at: string;
  course_name: string | null;
  course_code: string | null;
  course_color: string | null;
};

export async function getAssignmentsForCurrentUser(filters: AssignmentFilters = {}) {
  const user = await getCurrentDatabaseUser();
  const conditions = ["a.user_id = ?"];
  const params: string[] = [user.id];

  if (filters.courseId) {
    conditions.push("a.course_id = ?");
    params.push(filters.courseId);
  }

  if (filters.status) {
    conditions.push("a.status = ?");
    params.push(filters.status);
  }

  if (filters.priority) {
    conditions.push("a.priority = ?");
    params.push(filters.priority);
  }

  const rows = getDatabase()
    .prepare(
      `SELECT
        a.*,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM assignments a
      LEFT JOIN courses c
        ON c.id = a.course_id
        AND c.user_id = a.user_id
      WHERE ${conditions.join(" AND ")}
      ORDER BY
        CASE a.status WHEN 'completed' THEN 1 ELSE 0 END ASC,
        a.due_date ASC,
        a.created_at DESC`
    )
    .all(...params) as AssignmentRow[];

  return rows.map(mapAssignmentRow);
}

export async function getAssignmentForCurrentUser(assignmentId: string) {
  const user = await getCurrentDatabaseUser();
  const row = getDatabase()
    .prepare(
      `SELECT
        a.*,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM assignments a
      LEFT JOIN courses c
        ON c.id = a.course_id
        AND c.user_id = a.user_id
      WHERE a.id = ? AND a.user_id = ?`
    )
    .get(assignmentId, user.id) as AssignmentRow | undefined;

  return row ? mapAssignmentRow(row) : null;
}

export async function createAssignmentForCurrentUser(
  input: ValidatedAssignmentInput
) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  const now = new Date().toISOString();
  const assignmentId = createId();

  getDatabase()
    .prepare(
      `INSERT INTO assignments (
        id,
        user_id,
        course_id,
        title,
        description,
        due_date,
        priority,
        status,
        marks_weight,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      assignmentId,
      user.id,
      input.courseId,
      input.title,
      input.description,
      input.dueDate,
      input.priority,
      input.status,
      input.marksWeight,
      now,
      now
    );

  return assignmentId;
}

export async function updateAssignmentForCurrentUser(
  assignmentId: string,
  input: ValidatedAssignmentInput
) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  const result = getDatabase()
    .prepare(
      `UPDATE assignments
        SET course_id = ?,
          title = ?,
          description = ?,
          due_date = ?,
          priority = ?,
          status = ?,
          marks_weight = ?,
          updated_at = ?
        WHERE id = ? AND user_id = ?`
    )
    .run(
      input.courseId,
      input.title,
      input.description,
      input.dueDate,
      input.priority,
      input.status,
      input.marksWeight,
      new Date().toISOString(),
      assignmentId,
      user.id
    );

  return result.changes > 0;
}

export async function deleteAssignmentForCurrentUser(assignmentId: string) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare("DELETE FROM assignments WHERE id = ? AND user_id = ?")
    .run(assignmentId, user.id);

  return result.changes > 0;
}

export async function markAssignmentCompletedForCurrentUser(assignmentId: string) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare(
      `UPDATE assignments
        SET status = 'completed',
          updated_at = ?
        WHERE id = ? AND user_id = ?`
    )
    .run(new Date().toISOString(), assignmentId, user.id);

  return result.changes > 0;
}

function assertCourseBelongsToUser(courseId: string, userId: string) {
  const course = getDatabase()
    .prepare("SELECT id FROM courses WHERE id = ? AND user_id = ?")
    .get(courseId, userId);

  if (!course) {
    throw new Error("COURSE_NOT_FOUND");
  }
}

function mapAssignmentRow(row: AssignmentRow): Assignment {
  return {
    id: row.id,
    userId: row.user_id,
    courseId: row.course_id,
    title: row.title,
    description: row.description,
    dueDate: row.due_date,
    priority: row.priority,
    status: row.status,
    marksWeight: row.marks_weight,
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
