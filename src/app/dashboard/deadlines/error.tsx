"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function DeadlinesError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The deadlines view could not finish loading."
        eyebrow="Visibility"
        title="Deadlines"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your deadline timeline."
        title="Deadlines could not load"
      />
    </div>
  );
}
