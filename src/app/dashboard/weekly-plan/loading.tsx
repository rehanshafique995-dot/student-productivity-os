import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function WeeklyPlanLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your weekly planning board."
        eyebrow="Planning"
        title="Weekly Plan"
      />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <LoadingSkeleton className="min-h-[34rem]" rows={9} />
        <LoadingSkeleton className="min-h-96" rows={8} />
      </section>
    </div>
  );
}
