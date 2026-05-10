"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  createAssignmentForCurrentUser,
  deleteAssignmentForCurrentUser,
  getAssignmentForCurrentUser,
  markAssignmentCompletedForCurrentUser,
  updateAssignmentForCurrentUser
} from "@/lib/assignments/queries";
import type { AssignmentActionState } from "@/lib/assignments/types";
import {
  getAssignmentFormValues,
  validateAssignmentForm
} from "@/lib/assignments/validation";

export async function createAssignmentAction(
  _previousState: AssignmentActionState,
  formData: FormData
): Promise<AssignmentActionState> {
  const values = getAssignmentFormValues(formData);
  const result = validateAssignmentForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  try {
    await createAssignmentForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getAssignmentMutationError(error, "create"),
      values
    };
  }

  revalidatePath("/dashboard/assignments");
  redirect("/dashboard/assignments");
}

export async function updateAssignmentAction(
  assignmentId: string,
  _previousState: AssignmentActionState,
  formData: FormData
): Promise<AssignmentActionState> {
  const values = getAssignmentFormValues(formData);
  const result = validateAssignmentForm(values);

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
    wasUpdated = await updateAssignmentForCurrentUser(assignmentId, result.data);
  } catch (error) {
    return {
      status: "error",
      message: getAssignmentMutationError(error, "update"),
      values
    };
  }

  if (!wasUpdated) {
    notFound();
  }

  revalidatePath("/dashboard/assignments");
  revalidatePath(`/dashboard/assignments/${assignmentId}/edit`);
  redirect("/dashboard/assignments");
}

export async function deleteAssignmentAction(assignmentId: string) {
  const assignment = await getAssignmentForCurrentUser(assignmentId);

  if (!assignment) {
    notFound();
  }

  await deleteAssignmentForCurrentUser(assignmentId);
  revalidatePath("/dashboard/assignments");
  redirect("/dashboard/assignments");
}

export async function markAssignmentCompletedAction(assignmentId: string) {
  const assignment = await getAssignmentForCurrentUser(assignmentId);

  if (!assignment) {
    notFound();
  }

  await markAssignmentCompletedForCurrentUser(assignmentId);
  revalidatePath("/dashboard/assignments");
}

function getAssignmentMutationError(error: unknown, action: "create" | "update") {
  if (error instanceof Error && error.message === "COURSE_NOT_FOUND") {
    return "Choose one of your courses, or leave the course field unassigned.";
  }

  return `We could not ${action} this assignment. Please try again.`;
}
