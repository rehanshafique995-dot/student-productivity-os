"use client";

import Link from "next/link";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function CourseDetailError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <Link
            className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
            href="/dashboard/courses"
          >
            Back To Courses
          </Link>
        }
        description="The course detail view could not finish loading."
        eyebrow="Course"
        title="Course"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this view to retry loading course details."
        title="Course could not load"
      />
    </div>
  );
}
