import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function StudySessionsLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your study sessions workspace."
        eyebrow="Focus"
        title="Study Sessions"
      />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-6">
          <div className="grid gap-6 2xl:grid-cols-2">
            <LoadingSkeleton className="min-h-80" rows={6} />
            <LoadingSkeleton className="min-h-80" rows={6} />
          </div>
          <LoadingSkeleton variant="list" rows={4} />
        </div>
        <LoadingSkeleton className="min-h-96" rows={8} />
      </section>
    </div>
  );
}
