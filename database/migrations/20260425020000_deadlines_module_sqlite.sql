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
