"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { markWeeklyPlanItemCompletedAction } from "@/lib/weekly-plan/actions";

type CompleteWeeklyPlanItemButtonProps = {
  itemId: string;
};

export function CompleteWeeklyPlanItemButton({
  itemId
}: CompleteWeeklyPlanItemButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await markWeeklyPlanItemCompletedAction(itemId);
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
