import { LoadingSkeleton } from "@/components/core/loading-skeleton";
import { PageHeader } from "@/components/core/page-header";

export default function NoteEditorLoading() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Loading this note editor."
        eyebrow="Note Editor"
        title="Loading Note"
      />
      <LoadingSkeleton className="max-w-5xl min-h-[34rem]" rows={9} />
    </div>
  );
}
