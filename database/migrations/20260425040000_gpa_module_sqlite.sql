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
