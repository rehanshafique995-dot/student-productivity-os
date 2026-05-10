import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function CourseDetailLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading course details."
        eyebrow="Course"
        title="Course"
      />
      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <LoadingSkeleton rows={4} />
        <LoadingSkeleton rows={5} />
      </section>
    </div>
  );
}
