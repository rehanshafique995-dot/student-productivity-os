import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function DashboardOverviewLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your academic overview."
        eyebrow="Overview"
        title="Main Dashboard"
      />
      <section className="grid gap-5 md:grid-cols-2 2xl:grid-cols-5">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-6">
          <LoadingSkeleton className="min-h-80" rows={6} />
          <div className="grid gap-6 2xl:grid-cols-2">
            <LoadingSkeleton className="min-h-80" rows={6} />
            <LoadingSkeleton className="min-h-80" rows={6} />
          </div>
        </div>
        <LoadingSkeleton className="min-h-[42rem]" rows={10} />
      </section>
    </div>
  );
}
