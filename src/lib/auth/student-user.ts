import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { createId, getDatabase } from "@/lib/db/sqlite";

export type DatabaseUser = {
  id: string;
  clerkUserId: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string | null;
};

type UserRow = {
  id: string;
  clerk_user_id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  image_url: string | null;
};

export async function getCurrentDatabaseUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    redirect("/login");
  }

  const db = getDatabase();
  const now = new Date().toISOString();
  const email = clerkUser.primaryEmailAddress?.emailAddress ?? `${clerkUser.id}@clerk.local`;
  const existingUser = db
    .prepare("SELECT * FROM users WHERE clerk_user_id = ?")
    .get(clerkUser.id) as UserRow | undefined;

  if (!existingUser) {
    const userId = createId();

    db.prepare(
      `INSERT INTO users (
        id,
        clerk_user_id,
        email,
        first_name,
        last_name,
        image_url,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      userId,
      clerkUser.id,
      email,
      clerkUser.firstName,
      clerkUser.lastName,
      clerkUser.imageUrl,
      now,
      now
    );

    db.prepare(
      `INSERT INTO profiles (
        id,
        user_id,
        full_name,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, ?)`
    ).run(createId(), userId, clerkUser.fullName, now, now);

    return {
      id: userId,
      clerkUserId: clerkUser.id,
      email,
      firstName: clerkUser.firstName,
      lastName: clerkUser.lastName,
      imageUrl: clerkUser.imageUrl
    };
  }

  db.prepare(
    `UPDATE users
      SET email = ?,
        first_name = ?,
        last_name = ?,
        image_url = ?,
        updated_at = ?
      WHERE id = ?`
  ).run(
    email,
    clerkUser.firstName,
    clerkUser.lastName,
    clerkUser.imageUrl,
    now,
    existingUser.id
  );

  db.prepare(
    `INSERT INTO profiles (
      id,
      user_id,
      full_name,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO NOTHING`
  ).run(createId(), existingUser.id, clerkUser.fullName, now, now);

  return mapUserRow({
    ...existingUser,
    email,
    first_name: clerkUser.firstName,
    last_name: clerkUser.lastName,
    image_url: clerkUser.imageUrl
  });
}

function mapUserRow(row: UserRow): DatabaseUser {
  return {
    id: row.id,
    clerkUserId: row.clerk_user_id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    imageUrl: row.image_url
  };
}
