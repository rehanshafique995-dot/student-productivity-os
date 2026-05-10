import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function CoursesLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading your course workspace."
        eyebrow="Curriculum"
        title="Courses"
      />
      <section className="grid gap-5 md:grid-cols-3">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
      </section>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <LoadingSkeleton className="min-h-80" rows={5} />
        <LoadingSkeleton className="min-h-96" rows={7} />
      </section>
    </div>
  );
}
