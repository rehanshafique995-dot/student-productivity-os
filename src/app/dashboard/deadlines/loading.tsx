import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function DeadlinesLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your deadline view."
        eyebrow="Visibility"
        title="Deadlines"
      />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <LoadingSkeleton className="min-h-96" rows={7} />
        <LoadingSkeleton className="min-h-96" rows={7} />
      </section>
      <LoadingSkeleton variant="table" rows={4} />
    </div>
  );
}
