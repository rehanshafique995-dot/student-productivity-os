"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function EditAssignmentError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The assignment editor could not finish loading."
        eyebrow="Assignment"
        title="Edit Assignment"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading the assignment editor."
        title="Editor could not load"
      />
    </div>
  );
}
