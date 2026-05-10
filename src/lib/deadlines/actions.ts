"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createManualDeadlineForCurrentUser } from "@/lib/deadlines/queries";
import type { ManualDeadlineActionState } from "@/lib/deadlines/types";
import {
  getManualDeadlineFormValues,
  validateManualDeadlineForm
} from "@/lib/deadlines/validation";

export async function createManualDeadlineAction(
  _previousState: ManualDeadlineActionState,
  formData: FormData
): Promise<ManualDeadlineActionState> {
  const values = getManualDeadlineFormValues(formData);
  const result = validateManualDeadlineForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  try {
    await createManualDeadlineForCurrentUser(result.data);
  } catch {
    return {
      status: "error",
      message: "We could not create this deadline. Please try again.",
      values
    };
  }

  revalidatePath("/dashboard/deadlines");
  redirect("/dashboard/deadlines");
}
