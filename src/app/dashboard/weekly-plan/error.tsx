"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function WeeklyPlanError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The weekly planning board could not finish loading."
        eyebrow="Planning"
        title="Weekly Plan"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your weekly plan."
        title="Weekly plan could not load"
      />
    </div>
  );
}
