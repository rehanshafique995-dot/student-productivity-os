import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function EditCourseLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading course editor."
        eyebrow="Course"
        title="Edit Course"
      />
      <LoadingSkeleton className="max-w-3xl" rows={7} />
    </div>
  );
}
