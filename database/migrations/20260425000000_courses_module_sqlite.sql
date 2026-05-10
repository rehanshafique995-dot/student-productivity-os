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
