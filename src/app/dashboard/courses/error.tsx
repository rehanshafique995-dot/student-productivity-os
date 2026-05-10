"use client";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function CoursesError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        description="The courses workspace could not finish loading."
        eyebrow="Curriculum"
        title="Courses"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading your courses."
        title="Courses could not load"
      />
    </div>
  );
}
