import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/core/page-header";
import { DeleteNoteButton } from "@/components/notes/delete-note-button";
import { NoteForm } from "@/components/notes/note-form";
import { PinNoteButton } from "@/components/notes/pin-note-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";
import { updateNoteAction } from "@/lib/notes/actions";
import { getNoteForCurrentUser } from "@/lib/notes/queries";
import { noteToFormValues } from "@/lib/notes/validation";

type NoteEditorPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NoteEditorPage({ params }: NoteEditorPageProps) {
  const { id } = await params;
  const note = await getNoteForCurrentUser(id);

  if (!note) {
    notFound();
  }

  const courses = await getCoursesForCurrentUser();
  const updateAction = updateNoteAction.bind(null, note.id);

  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <>
            <Link
              className="inline-flex h-9 items-center justify-center rounded-xl border border-border bg-background px-3 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
              href="/dashboard/notes"
            >
              Back to Notes
            </Link>
            <PinNoteButton isPinned={note.isPinned} noteId={note.id} />
            <DeleteNoteButton noteId={note.id} noteTitle={note.title} />
          </>
        }
        description="Edit the title, course link, tags, and content for this private note."
        eyebrow={note.isPinned ? "Pinned Note" : "Note Editor"}
        title={note.title}
      />

      <Card className="max-w-5xl">
        <CardHeader>
          <CardTitle>Note Details</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Course links are optional and limited to courses in your account.
          </p>
        </CardHeader>
        <CardContent>
          <NoteForm
            action={updateAction}
            courses={courses}
            initialValues={noteToFormValues(note)}
            pendingLabel="Saving..."
            submitLabel="Save Note"
            variant="editor"
          />
        </CardContent>
      </Card>
    </div>
  );
}
