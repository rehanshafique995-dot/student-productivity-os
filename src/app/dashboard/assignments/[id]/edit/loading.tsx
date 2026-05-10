import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function EditAssignmentLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading assignment editor."
        eyebrow="Assignment"
        title="Edit Assignment"
      />
      <LoadingSkeleton className="max-w-3xl" rows={7} />
    </div>
  );
}
