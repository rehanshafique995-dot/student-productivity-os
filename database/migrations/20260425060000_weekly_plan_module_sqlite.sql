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
