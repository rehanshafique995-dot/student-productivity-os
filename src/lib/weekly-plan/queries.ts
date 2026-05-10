import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";
import type {
  WeeklyPlanItem,
  WeeklyPlanItemStatus
} from "@/lib/weekly-plan/types";
import type { ValidatedWeeklyPlanItemInput } from "@/lib/weekly-plan/validation";

type WeeklyPlanItemRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  day_of_week: number;
  planned_date: string;
  course_id: string | null;
  assignment_id: string | null;
  status: WeeklyPlanItemStatus;
  created_at: string;
  updated_at: string;
  course_name: string | null;
  course_code: string | null;
  course_color: string | null;
  assignment_title: string | null;
  assignment_due_date: string | null;
  assignment_status: string | null;
};

export async function getWeeklyPlanItemsForCurrentUser(
  weekStart: string,
  weekEnd: string
) {
  const user = await getCurrentDatabaseUser();
  const rows = getDatabase()
    .prepare(
      `SELECT
        w.*,
        c.course_name,
        c.course_code,
        c.color AS course_color,
        a.title AS assignment_title,
        a.due_date AS assignment_due_date,
        a.status AS assignment_status
      FROM weekly_plan_items w
      LEFT JOIN courses c
        ON c.id = w.course_id
        AND c.user_id = w.user_id
      LEFT JOIN assignments a
        ON a.id = w.assignment_id
        AND a.user_id = w.user_id
      WHERE w.user_id = ?
        AND w.planned_date >= ?
        AND w.planned_date <= ?
      ORDER BY
        w.day_of_week ASC,
        CASE w.status WHEN 'completed' THEN 1 ELSE 0 END ASC,
        w.created_at ASC`
    )
    .all(user.id, weekStart, weekEnd) as WeeklyPlanItemRow[];

  return rows.map(mapWeeklyPlanItemRow);
}

export async function createWeeklyPlanItemForCurrentUser(
  input: ValidatedWeeklyPlanItemInput
) {
  const user = await getCurrentDatabaseUser();

  if (input.courseId) {
    assertCourseBelongsToUser(input.courseId, user.id);
  }

  if (input.assignmentId) {
    assertAssignmentBelongsToUser(input.assignmentId, user.id);
  }

  const now = new Date().toISOString();
  const itemId = createId();

  getDatabase()
    .prepare(
      `INSERT INTO weekly_plan_items (
        id,
        user_id,
        title,
        description,
        day_of_week,
        planned_date,
        course_id,
        assignment_id,
        status,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      itemId,
      user.id,
      input.title,
      input.description,
      input.dayOfWeek,
      input.plannedDate,
      input.courseId,
      input.assignmentId,
      input.status,
      now,
      now
    );

  return itemId;
}

export async function markWeeklyPlanItemCompletedForCurrentUser(itemId: string) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare(
      `UPDATE weekly_plan_items
        SET status = 'completed',
          updated_at = ?
        WHERE id = ? AND user_id = ?`
    )
    .run(new Date().toISOString(), itemId, user.id);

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

function assertAssignmentBelongsToUser(assignmentId: string, userId: string) {
  const assignment = getDatabase()
    .prepare("SELECT id FROM assignments WHERE id = ? AND user_id = ?")
    .get(assignmentId, userId);

  if (!assignment) {
    throw new Error("ASSIGNMENT_NOT_FOUND");
  }
}

function mapWeeklyPlanItemRow(row: WeeklyPlanItemRow): WeeklyPlanItem {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    dayOfWeek: row.day_of_week,
    plannedDate: row.planned_date,
    courseId: row.course_id,
    assignmentId: row.assignment_id,
    status: row.status,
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
        : null,
    assignment:
      row.assignment_id && row.assignment_title && row.assignment_due_date
        ? {
            id: row.assignment_id,
            title: row.assignment_title,
            dueDate: row.assignment_due_date,
            status:
              row.assignment_status === "completed"
                ? "completed"
                : row.assignment_status === "in_progress"
                  ? "in_progress"
                  : "pending"
          }
        : null
  };
}
