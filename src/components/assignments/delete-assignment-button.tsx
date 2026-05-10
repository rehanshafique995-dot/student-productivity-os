"use client";

import { ConfirmDialog } from "@/components/core/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteAssignmentAction } from "@/lib/assignments/actions";

type DeleteAssignmentButtonProps = {
  assignmentId: string;
  assignmentTitle: string;
};

export function DeleteAssignmentButton({
  assignmentId,
  assignmentTitle
}: DeleteAssignmentButtonProps) {
  return (
    <ConfirmDialog
      confirmLabel="Delete Assignment"
      description={`This will permanently delete ${assignmentTitle}. Due date data for this assignment will be removed too.`}
      onConfirm={() => deleteAssignmentAction(assignmentId)}
      title="Delete this assignment?"
      trigger={
        <Button size="sm" type="button" variant="destructive">
          Delete
        </Button>
      }
      variant="destructive"
    />
  );
}
