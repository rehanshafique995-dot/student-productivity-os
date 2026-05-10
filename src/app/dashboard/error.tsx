"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function DashboardOverviewError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The dashboard analytics could not finish loading."
        eyebrow="Overview"
        title="Main Dashboard"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your analytics."
        title="Dashboard could not load"
      />
    </div>
  );
}
