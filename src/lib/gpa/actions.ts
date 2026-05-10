"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createGpaRecordForCurrentUser } from "@/lib/gpa/queries";
import type { GpaActionState } from "@/lib/gpa/types";
import { getGpaFormValues, validateGpaForm } from "@/lib/gpa/validation";

export async function createGpaRecordAction(
  _previousState: GpaActionState,
  formData: FormData
): Promise<GpaActionState> {
  const values = getGpaFormValues(formData);
  const result = validateGpaForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  try {
    await createGpaRecordForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getGpaMutationError(error),
      values
    };
  }

  revalidatePath("/dashboard/gpa");
  redirect("/dashboard/gpa");
}

function getGpaMutationError(error: unknown) {
  if (error instanceof Error && error.message.includes("UNIQUE")) {
    return "A GPA record already exists for this semester.";
  }

  return "We could not create this GPA record. Please try again.";
}
