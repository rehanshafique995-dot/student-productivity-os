import { randomUUID } from "node:crypto";
import { dirname, isAbsolute, join } from "node:path";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const DEFAULT_DATABASE_DIRECTORY = ".data";
const DEFAULT_DATABASE_FILENAME = "student-productivity-os.sqlite";

declare global {
  // eslint-disable-next-line no-var
  var studentProductivityDb: DatabaseSync | undefined;
}

export function getDatabase() {
  if (globalThis.studentProductivityDb) {
    return globalThis.studentProductivityDb;
  }

  const databasePath = resolveDatabasePath();
  mkdirSync(dirname(databasePath), { recursive: true });

  const db = new DatabaseSync(databasePath);
  db.exec("PRAGMA foreign_keys = ON;");
  runMigrations(db);

  globalThis.studentProductivityDb = db;

  return db;
}

export function createId() {
  return randomUUID();
}

function resolveDatabasePath() {
  const configuredPath = process.env.DATABASE_PATH;

  if (!configuredPath) {
    return join(process.cwd(), DEFAULT_DATABASE_DIRECTORY, DEFAULT_DATABASE_FILENAME);
  }

  if (isAbsolute(configuredPath)) {
    return configuredPath;
  }

  return join(/*turbopackIgnore: true*/ process.cwd(), configuredPath);
}

function runMigrations(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      clerk_user_id TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      first_name TEXT,
      last_name TEXT,
      image_url TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL UNIQUE,
      full_name TEXT,
      university TEXT,
      degree TEXT,
      default_semester TEXT,
      theme_preference TEXT NOT NULL DEFAULT 'SYSTEM',
      accent_color TEXT,
      timezone TEXT,
      default_grade_scale TEXT,
      onboarding_completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_name TEXT NOT NULL,
      course_code TEXT NOT NULL,
      instructor_name TEXT,
      credit_hours INTEGER NOT NULL,
      semester TEXT NOT NULL,
      color TEXT,
      description TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE (user_id, course_code, semester)
    );

    CREATE INDEX IF NOT EXISTS courses_user_semester_idx
      ON courses(user_id, semester);

    CREATE INDEX IF NOT EXISTS courses_user_created_idx
      ON courses(user_id, created_at);

    CREATE TABLE IF NOT EXISTS assignments (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT,
      title TEXT NOT NULL,
      description TEXT,
      due_date TEXT NOT NULL,
      priority TEXT NOT NULL DEFAULT 'medium',
      status TEXT NOT NULL DEFAULT 'pending',
      marks_weight REAL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS assignments_user_due_idx
      ON assignments(user_id, due_date);

    CREATE INDEX IF NOT EXISTS assignments_user_status_due_idx
      ON assignments(user_id, status, due_date);

    CREATE INDEX IF NOT EXISTS assignments_course_due_idx
      ON assignments(course_id, due_date);

    CREATE TABLE IF NOT EXISTS manual_deadlines (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      due_date TEXT NOT NULL,
      type TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS manual_deadlines_user_due_idx
      ON manual_deadlines(user_id, due_date);

    CREATE INDEX IF NOT EXISTS manual_deadlines_user_type_due_idx
      ON manual_deadlines(user_id, type, due_date);

    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      is_pinned INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS notes_user_updated_idx
      ON notes(user_id, updated_at);

    CREATE INDEX IF NOT EXISTS notes_user_course_pinned_idx
      ON notes(user_id, course_id, is_pinned);

    CREATE INDEX IF NOT EXISTS notes_user_pinned_updated_idx
      ON notes(user_id, is_pinned, updated_at);

    CREATE TABLE IF NOT EXISTS gpa_records (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      semester TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE (user_id, semester)
    );

    CREATE INDEX IF NOT EXISTS gpa_records_user_created_idx
      ON gpa_records(user_id, created_at);

    CREATE TABLE IF NOT EXISTS gpa_course_entries (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      gpa_record_id TEXT NOT NULL,
      course_name TEXT NOT NULL,
      credit_hours INTEGER NOT NULL,
      grade TEXT NOT NULL,
      grade_points REAL NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (gpa_record_id) REFERENCES gpa_records(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS gpa_course_entries_record_idx
      ON gpa_course_entries(gpa_record_id);

    CREATE INDEX IF NOT EXISTS gpa_course_entries_user_record_idx
      ON gpa_course_entries(user_id, gpa_record_id);

    CREATE TABLE IF NOT EXISTS study_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      course_id TEXT,
      session_date TEXT NOT NULL,
      duration_minutes INTEGER NOT NULL,
      focus_rating INTEGER,
      notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS study_sessions_user_date_idx
      ON study_sessions(user_id, session_date);

    CREATE INDEX IF NOT EXISTS study_sessions_course_date_idx
      ON study_sessions(course_id, session_date);

    CREATE INDEX IF NOT EXISTS study_sessions_user_course_date_idx
      ON study_sessions(user_id, course_id, session_date);

    CREATE TABLE IF NOT EXISTS weekly_plan_items (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      day_of_week INTEGER NOT NULL,
      planned_date TEXT NOT NULL,
      course_id TEXT,
      assignment_id TEXT,
      status TEXT NOT NULL DEFAULT 'planned',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL,
      FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS weekly_plan_items_user_date_idx
      ON weekly_plan_items(user_id, planned_date);

    CREATE INDEX IF NOT EXISTS weekly_plan_items_user_status_date_idx
      ON weekly_plan_items(user_id, status, planned_date);

    CREATE INDEX IF NOT EXISTS weekly_plan_items_course_idx
      ON weekly_plan_items(course_id);

    CREATE INDEX IF NOT EXISTS weekly_plan_items_assignment_idx
      ON weekly_plan_items(assignment_id);
  `);

  ensureColumn(db, "profiles", "university", "TEXT");
  ensureColumn(db, "profiles", "degree", "TEXT");
}

function ensureColumn(
  db: DatabaseSync,
  tableName: string,
  columnName: string,
  definition: string
) {
  const columns = db.prepare(`PRAGMA table_info(${tableName})`).all() as {
    name: string;
  }[];

  if (columns.some((column) => column.name === columnName)) {
    return;
  }

  db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition};`);
}
