import { getCurrentDatabaseUser } from "@/lib/auth/student-user";
import { createId, getDatabase } from "@/lib/db/sqlite";
import { calculateSemesterGpa } from "@/lib/gpa/calculations";
import type { GpaCourseEntry, GpaRecord } from "@/lib/gpa/types";
import type { ValidatedGpaRecordInput } from "@/lib/gpa/validation";

type GpaRecordRow = {
  id: string;
  user_id: string;
  semester: string;
  created_at: string;
  updated_at: string;
};

type GpaCourseEntryRow = {
  id: string;
  user_id: string;
  gpa_record_id: string;
  course_name: string;
  credit_hours: number;
  grade: string;
  grade_points: number;
  created_at: string;
  updated_at: string;
};

export async function getGpaRecordsForCurrentUser() {
  const user = await getCurrentDatabaseUser();
  const db = getDatabase();
  const recordRows = db
    .prepare(
      `SELECT *
        FROM gpa_records
        WHERE user_id = ?
        ORDER BY created_at DESC`
    )
    .all(user.id) as GpaRecordRow[];
  const entryRows = db
    .prepare(
      `SELECT *
        FROM gpa_course_entries
        WHERE user_id = ?
        ORDER BY created_at ASC`
    )
    .all(user.id) as GpaCourseEntryRow[];
  const entriesByRecord = new Map<string, GpaCourseEntry[]>();

  for (const entryRow of entryRows) {
    const entry = mapGpaCourseEntryRow(entryRow);
    const existingEntries = entriesByRecord.get(entry.gpaRecordId) ?? [];
    existingEntries.push(entry);
    entriesByRecord.set(entry.gpaRecordId, existingEntries);
  }

  return recordRows.map((row) => mapGpaRecordRow(row, entriesByRecord.get(row.id) ?? []));
}

export async function createGpaRecordForCurrentUser(
  input: ValidatedGpaRecordInput
) {
  const user = await getCurrentDatabaseUser();
  const db = getDatabase();
  const now = new Date().toISOString();
  const recordId = createId();

  db.exec("BEGIN IMMEDIATE");

  try {
    db.prepare(
      `INSERT INTO gpa_records (
        id,
        user_id,
        semester,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?)`
    ).run(recordId, user.id, input.semester, now, now);

    const insertEntry = db.prepare(
      `INSERT INTO gpa_course_entries (
        id,
        user_id,
        gpa_record_id,
        course_name,
        credit_hours,
        grade,
        grade_points,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    for (const entry of input.entries) {
      insertEntry.run(
        createId(),
        user.id,
        recordId,
        entry.courseName,
        entry.creditHours,
        entry.grade,
        entry.gradePoints,
        now,
        now
      );
    }

    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  return recordId;
}

function mapGpaRecordRow(row: GpaRecordRow, entries: GpaCourseEntry[]): GpaRecord {
  const summary = calculateSemesterGpa(entries);

  return {
    id: row.id,
    userId: row.user_id,
    semester: row.semester,
    entries,
    totalCredits: summary.totalCredits,
    totalQualityPoints: summary.totalQualityPoints,
    semesterGpa: summary.gpa,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function mapGpaCourseEntryRow(row: GpaCourseEntryRow): GpaCourseEntry {
  return {
    id: row.id,
    userId: row.user_id,
    gpaRecordId: row.gpa_record_id,
    courseName: row.course_name,
    creditHours: row.credit_hours,
    grade: row.grade,
    gradePoints: row.grade_points,
    qualityPoints: row.credit_hours * row.grade_points,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
