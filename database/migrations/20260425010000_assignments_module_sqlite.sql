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
