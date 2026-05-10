"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  createCourseForCurrentUser,
  deleteCourseForCurrentUser,
  getCourseForCurrentUser,
  updateCourseForCurrentUser
} from "@/lib/courses/queries";
import type { CourseActionState } from "@/lib/courses/types";
import {
  getCourseFormValues,
  validateCourseForm
} from "@/lib/courses/validation";

export async function createCourseAction(
  _previousState: CourseActionState,
  formData: FormData
): Promise<CourseActionState> {
  const values = getCourseFormValues(formData);
  const result = validateCourseForm(values);

  if (!result.ok) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors: result.errors,
      values
    };
  }

  let courseId: string;

  try {
    courseId = await createCourseForCurrentUser(result.data);
  } catch (error) {
    return {
      status: "error",
      message: getCourseMutationError(error, "create"),
      values
    };
  }

  revalidatePath("/dashboard/courses");
  redirect(`/dashboard/courses/${courseId}`);
}

export async function updateCourseAction(
  courseId: string,
  _previousState: CourseActionState,
  formData: FormData
): Promise<CourseActionState> {
  const values = getCourseFormValues(formData);
  const result = validateCourseForm(values);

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
    wasUpdated = await updateCourseForCurrentUser(courseId, result.data);
  } catch (error) {
    return {
      status: "error",
      message: getCourseMutationError(error, "update"),
      values
    };
  }

  if (!wasUpdated) {
    notFound();
  }

  revalidatePath("/dashboard/courses");
  revalidatePath(`/dashboard/courses/${courseId}`);
  redirect(`/dashboard/courses/${courseId}`);
}

export async function deleteCourseAction(courseId: string) {
  const course = await getCourseForCurrentUser(courseId);

  if (!course) {
    notFound();
  }

  await deleteCourseForCurrentUser(courseId);
  revalidatePath("/dashboard/courses");
  redirect("/dashboard/courses");
}

function getCourseMutationError(error: unknown, action: "create" | "update") {
  if (error instanceof Error && error.message.includes("UNIQUE")) {
    return "A course with this code already exists for that semester.";
  }

  return `We could not ${action} this course. Please try again.`;
}
