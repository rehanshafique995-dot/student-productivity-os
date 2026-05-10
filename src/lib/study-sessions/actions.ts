"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createStudySessionForCurrentUser } from "@/lib/study-sessions/queries";
import type { StudySessionActionState } from "@/lib/study-sessions/types";
import {
  getStudySessionFormValues,
  validateStudySessionForm
} from "@/lib/study-sessions/validation";

export async function createStudySessionAction(
  _previousState: StudySessionActionState,
  formData: FormData
): Promise<StudySessionActionState> {
  const values = getStudySessionFormValues(formData);
  const result = validateStudySessionForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  try {
    await createStudySessionForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getStudySessionMutationError(error),
      values
    };
  }

  revalidatePath("/dashboard/study-sessions");
  redirect("/dashboard/study-sessions");
}

function getStudySessionMutationError(error: unknown) {
  if (error instanceof Error && error.message === "COURSE_NOT_FOUND") {
    return "Choose one of your courses, or leave the course field unassigned.";
  }

  return "We could not log this study session. Please try again.";
}
