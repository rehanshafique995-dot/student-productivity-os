"use client";

import { ConfirmDialog } from "@/components/core/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteCourseAction } from "@/lib/courses/actions";

type DeleteCourseButtonProps = {
  courseId: string;
  courseName: string;
};

export function DeleteCourseButton({
  courseId,
  courseName
}: DeleteCourseButtonProps) {
  return (
    <ConfirmDialog
      confirmLabel="Delete Course"
      description={`This will permanently delete ${courseName}. Any linked assignments will remain in your account but become unassigned.`}
      onConfirm={() => deleteCourseAction(courseId)}
      title="Delete this course?"
      trigger={
        <Button size="sm" type="button" variant="destructive">
          Delete
        </Button>
      }
      variant="destructive"
    />
  );
}
