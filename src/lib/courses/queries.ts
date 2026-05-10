import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";
import type { Course } from "@/lib/courses/types";
import type { ValidatedCourseInput } from "@/lib/courses/validation";

type CourseRow = {
  id: string;
  user_id: string;
  course_name: string;
  course_code: string;
  instructor_name: string | null;
  credit_hours: number;
  semester: string;
  color: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export async function getCoursesForCurrentUser() {
  const user = await getCurrentDatabaseUser();
  const rows = getDatabase()
    .prepare(
      `SELECT *
        FROM courses
        WHERE user_id = ?
        ORDER BY semester DESC, course_name ASC`
    )
    .all(user.id) as CourseRow[];

  return rows.map(mapCourseRow);
}

export async function getCourseForCurrentUser(courseId: string) {
  const user = await getCurrentDatabaseUser();
  const row = getDatabase()
    .prepare("SELECT * FROM courses WHERE id = ? AND user_id = ?")
    .get(courseId, user.id) as CourseRow | undefined;

  return row ? mapCourseRow(row) : null;
}

export async function createCourseForCurrentUser(input: ValidatedCourseInput) {
  const user = await getCurrentDatabaseUser();
  const db = getDatabase();
  const now = new Date().toISOString();
  const courseId = createId();

  db.prepare(
    `INSERT INTO courses (
      id,
      user_id,
      course_name,
      course_code,
      instructor_name,
      credit_hours,
      semester,
      color,
      description,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    courseId,
    user.id,
    input.courseName,
    input.courseCode,
    input.instructorName,
    input.creditHours,
    input.semester,
    input.color,
    input.description,
    now,
    now
  );

  return courseId;
}

export async function updateCourseForCurrentUser(
  courseId: string,
  input: ValidatedCourseInput
) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare(
      `UPDATE courses
        SET course_name = ?,
          course_code = ?,
          instructor_name = ?,
          credit_hours = ?,
          semester = ?,
          color = ?,
          description = ?,
          updated_at = ?
        WHERE id = ? AND user_id = ?`
    )
    .run(
      input.courseName,
      input.courseCode,
      input.instructorName,
      input.creditHours,
      input.semester,
      input.color,
      input.description,
      new Date().toISOString(),
      courseId,
      user.id
    );

  return result.changes > 0;
}

export async function deleteCourseForCurrentUser(courseId: string) {
  const user = await getCurrentDatabaseUser();
  const result = getDatabase()
    .prepare("DELETE FROM courses WHERE id = ? AND user_id = ?")
    .run(courseId, user.id);

  return result.changes > 0;
}

function mapCourseRow(row: CourseRow): Course {
  return {
    id: row.id,
    userId: row.user_id,
    courseName: row.course_name,
    courseCode: row.course_code,
    instructorName: row.instructor_name,
    creditHours: row.credit_hours,
    semester: row.semester,
    color: row.color,
    description: row.description,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
