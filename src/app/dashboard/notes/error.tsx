"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function NotesError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The notes workspace could not finish loading."
        eyebrow="Knowledge"
        title="Notes"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your notes."
        title="Notes could not load"
      />
    </div>
  );
}
