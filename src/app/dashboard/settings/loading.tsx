import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function SettingsLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your settings workspace."
        eyebrow="Preferences"
        title="Settings"
      />
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <LoadingSkeleton className="min-h-[38rem]" rows={9} />
        <LoadingSkeleton className="min-h-80" rows={6} />
      </section>
    </div>
  );
}
