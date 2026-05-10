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
