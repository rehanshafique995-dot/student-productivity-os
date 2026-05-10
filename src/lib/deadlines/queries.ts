import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import type { Deadline, ManualDeadlineType } from "@/lib/deadlines/types";
import type { ValidatedManualDeadlineInput } from "@/lib/deadlines/validation";
import { createId, getDatabase } from "@/lib/db/sqlite";

type ManualDeadlineRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  due_date: string;
  type: ManualDeadlineType;
};

type AssignmentDeadlineRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  due_date: string;
  status: string;
  course_id: string | null;
  course_name: string | null;
  course_code: string | null;
  course_color: string | null;
};

export async function getDeadlinesForCurrentUser() {
  const user = await getCurrentDatabaseUser();
  const db = getDatabase();

  const manualRows = db
    .prepare(
      `SELECT *
        FROM manual_deadlines
        WHERE user_id = ?`
    )
    .all(user.id) as ManualDeadlineRow[];

  const assignmentRows = db
    .prepare(
      `SELECT
        a.id,
        a.user_id,
        a.title,
        a.description,
        a.due_date,
        a.status,
        a.course_id,
        c.course_name,
        c.course_code,
        c.color AS course_color
      FROM assignments a
      LEFT JOIN courses c
        ON c.id = a.course_id
        AND c.user_id = a.user_id
      WHERE a.user_id = ?`
    )
    .all(user.id) as AssignmentDeadlineRow[];

  return [...manualRows.map(mapManualDeadlineRow), ...assignmentRows.map(mapAssignmentDeadlineRow)]
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
}

export async function createManualDeadlineForCurrentUser(
  input: ValidatedManualDeadlineInput
) {
  const user = await getCurrentDatabaseUser();
  const now = new Date().toISOString();
  const deadlineId = createId();

  getDatabase()
    .prepare(
      `INSERT INTO manual_deadlines (
        id,
        user_id,
        title,
        description,
        due_date,
        type,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      deadlineId,
      user.id,
      input.title,
      input.description,
      input.dueDate,
      input.type,
      now,
      now
    );

  return deadlineId;
}

function mapManualDeadlineRow(row: ManualDeadlineRow): Deadline {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    dueDate: row.due_date,
    type: row.type,
    source: "manual",
    isCompleted: false,
    course: null,
    assignmentId: null
  };
}

function mapAssignmentDeadlineRow(row: AssignmentDeadlineRow): Deadline {
  return {
    id: `assignment:${row.id}`,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    dueDate: row.due_date,
    type: "assignment",
    source: "assignment",
    isCompleted: row.status === "completed",
    course:
      row.course_id && row.course_name && row.course_code
        ? {
            id: row.course_id,
            courseName: row.course_name,
            courseCode: row.course_code,
            color: row.course_color
          }
        : null,
    assignmentId: row.id
  };
}
