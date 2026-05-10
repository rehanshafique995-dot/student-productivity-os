"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function GpaError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The GPA workspace could not finish loading."
        eyebrow="Performance"
        title="GPA"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading GPA records."
        title="GPA could not load"
      />
    </div>
  );
}
