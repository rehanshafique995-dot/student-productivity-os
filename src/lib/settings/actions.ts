"use server";

import { revalidatePath } from "next/cache";

import { updateSettingsForCurrentUser } from "@/lib/settings/queries";
import type { SettingsActionState } from "@/lib/settings/types";
import {
  getSettingsFormValues,
  validateSettingsForm
} from "@/lib/settings/validation";

export async function updateSettingsAction(
  _previousState: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  const values = getSettingsFormValues(formData);
  const result = validateSettingsForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  const wasUpdated = await updateSettingsForCurrentUser(result.data);

  if (!wasUpdated) {
    return {
      status: "error",
      message: "We could not save your settings. Please refresh and try again.",
      values
    };
  }

  revalidatePath("/dashboard/settings");

  return {
    status: "success",
    message: "Settings saved successfully.",
    values
  };
}
