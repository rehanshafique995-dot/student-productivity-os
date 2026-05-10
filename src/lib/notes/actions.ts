"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  createNoteForCurrentUser,
  deleteNoteForCurrentUser,
  getNoteForCurrentUser,
  toggleNotePinnedForCurrentUser,
  updateNoteForCurrentUser
} from "@/lib/notes/queries";
import type { NoteActionState } from "@/lib/notes/types";
import { getNoteFormValues, validateNoteForm } from "@/lib/notes/validation";

export async function createNoteAction(
  _previousState: NoteActionState,
  formData: FormData
): Promise<NoteActionState> {
  const values = getNoteFormValues(formData);
  const result = validateNoteForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  let noteId: string;

  try {
    noteId = await createNoteForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getNoteMutationError(error, "create"),
      values
    };
  }

  revalidatePath("/dashboard/notes");
  redirect(`/dashboard/notes/${noteId}`);
}

export async function updateNoteAction(
  noteId: string,
  _previousState: NoteActionState,
  formData: FormData
): Promise<NoteActionState> {
  const values = getNoteFormValues(formData);
  const result = validateNoteForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  let wasUpdated: boolean;

  try {
    wasUpdated = await updateNoteForCurrentUser(noteId, result.data);
  } catch (error) {
    return {
      status: "error",
      message: getNoteMutationError(error, "update"),
      values
    };
  }

  if (!wasUpdated) {
    notFound();
  }

  revalidatePath("/dashboard/notes");
  revalidatePath(`/dashboard/notes/${noteId}`);
  redirect(`/dashboard/notes/${noteId}`);
}

export async function deleteNoteAction(noteId: string) {
  const note = await getNoteForCurrentUser(noteId);

  if (!note) {
    notFound();
  }

  await deleteNoteForCurrentUser(noteId);
  revalidatePath("/dashboard/notes");
  redirect("/dashboard/notes");
}

export async function toggleNotePinnedAction(noteId: string) {
  const wasUpdated = await toggleNotePinnedForCurrentUser(noteId);

  if (!wasUpdated) {
    notFound();
  }

  revalidatePath("/dashboard/notes");
  revalidatePath(`/dashboard/notes/${noteId}`);
}

function getNoteMutationError(error: unknown, action: "create" | "update") {
  if (error instanceof Error && error.message === "COURSE_NOT_FOUND") {
    return "Choose one of your courses, or leave the course field unassigned.";
  }

  return `We could not ${action} this note. Please try again.`;
}
