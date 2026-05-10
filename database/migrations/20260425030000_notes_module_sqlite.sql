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
