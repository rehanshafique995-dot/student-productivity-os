"use client";

import Link from "next/link";

import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { Button } from "@/components/ui/button";

export default function NoteEditorError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <Link
            className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
            href="/dashboard/notes"
          >
            Back to Notes
          </Link>
        }
        description="The note editor could not finish loading."
        eyebrow="Note Editor"
        title="Note could not load"
      />
      <EmptyState
        action={<Button onClick={reset}>Try Again</Button>}
        description="Refresh this editor to retry loading the note."
        title="Editor unavailable"
      />
    </div>
  );
}
