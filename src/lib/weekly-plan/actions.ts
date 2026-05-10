"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  createWeeklyPlanItemForCurrentUser,
  markWeeklyPlanItemCompletedForCurrentUser
} from "@/lib/weekly-plan/queries";
import type { WeeklyPlanActionState } from "@/lib/weekly-plan/types";
import {
  getWeeklyPlanFormValues,
  validateWeeklyPlanForm
} from "@/lib/weekly-plan/validation";

export async function createWeeklyPlanItemAction(
  _previousState: WeeklyPlanActionState,
  formData: FormData
): Promise<WeeklyPlanActionState> {
  const values = getWeeklyPlanFormValues(formData);
  const result = validateWeeklyPlanForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  try {
    await createWeeklyPlanItemForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getWeeklyPlanMutationError(error),
      values
    };
  }

  revalidatePath("/dashboard/weekly-plan");
  redirect("/dashboard/weekly-plan");
}

export async function markWeeklyPlanItemCompletedAction(itemId: string) {
  const wasUpdated = await markWeeklyPlanItemCompletedForCurrentUser(itemId);

  if (!wasUpdated) {
    notFound();
  }

  revalidatePath("/dashboard/weekly-plan");
}

function getWeeklyPlanMutationError(error: unknown) {
  if (error instanceof Error && error.message === "COURSE_NOT_FOUND") {
    return "Choose one of your courses, or leave the course field unassigned.";
  }

  if (error instanceof Error && error.message === "ASSIGNMENT_NOT_FOUND") {
    return "Choose one of your assignments, or leave the assignment field unassigned.";
  }

  return "We could not create this plan item. Please try again.";
}
