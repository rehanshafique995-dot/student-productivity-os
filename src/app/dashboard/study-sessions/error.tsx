"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function StudySessionsError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The study sessions workspace could not finish loading."
        eyebrow="Focus"
        title="Study Sessions"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your study sessions."
        title="Study sessions could not load"
      />
    </div>
  );
}
