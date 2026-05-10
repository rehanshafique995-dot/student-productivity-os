import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function AssignmentsLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your assignment workspace."
        eyebrow="Tasks"
        title="Assignments"
      />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <LoadingSkeleton variant="table" />
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <LoadingSkeleton className="min-h-80" rows={5} />
        <LoadingSkeleton className="min-h-96" rows={7} />
      </section>
    </div>
  );
}
