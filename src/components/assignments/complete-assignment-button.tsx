"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { markAssignmentCompletedAction } from "@/lib/assignments/actions";

type CompleteAssignmentButtonProps = {
  assignmentId: string;
};

export function CompleteAssignmentButton({
  assignmentId
}: CompleteAssignmentButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await markAssignmentCompletedAction(assignmentId);
          router.refresh();
        });
      }}
      size="sm"
      type="button"
      variant="secondary"
    >
      {isPending ? "Completing..." : "Complete"}
    </Button>
  );
}
