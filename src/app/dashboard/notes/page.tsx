import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { NoteCard } from "@/components/notes/note-card";
import { NoteFilterBar } from "@/components/notes/note-filter-bar";
import { NoteForm } from "@/components/notes/note-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";
import { createNoteAction } from "@/lib/notes/actions";
import { getNotesForCurrentUser } from "@/lib/notes/queries";
import { parseNoteFilters } from "@/lib/notes/validation";

type NotesPageProps = {
  searchParams: Promise<{
    q?: string | string[];
    courseId?: string | string[];
  }>;
};

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const filters = parseNoteFilters(await searchParams);
  const courses = await getCoursesForCurrentUser();
  const allNotes = await getNotesForCurrentUser();
  const notes = await getNotesForCurrentUser(filters);
  const pinnedCount = allNotes.filter((note) => note.isPinned).length;
  const courseLinkedCount = allNotes.filter((note) => note.courseId).length;
  const tagCount = new Set(
    allNotes.flatMap((note) => note.tags.map((tag) => tag.toLowerCase()))
  ).size;
  const hasFilters = Boolean(filters.query || filters.courseId);

  return (
    <div className="space-y-8">
      <PageHeader
        description="Capture course-linked writing, summaries, and study material in a focused searchable library."
        eyebrow="Knowledge"
        title="Notes"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description="Notes saved to your private workspace."
          title="Total"
          value={`${allNotes.length}`}
        />
        <StatCard
          description="Highlighted for fast return."
          title="Pinned"
          tone={pinnedCount > 0 ? "warning" : "default"}
          value={`${pinnedCount}`}
        />
        <StatCard
          description="Connected to one of your courses."
          title="Course Linked"
          value={`${courseLinkedCount}`}
        />
        <StatCard
          description="Unique labels across notes."
          title="Tags"
          tone={tagCount > 0 ? "success" : "default"}
          value={`${tagCount}`}
        />
      </section>

      <NoteFilterBar courses={courses} filters={filters} />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-5">
          <SectionHeader
            description="Search checks note titles and content. Course filters only use courses in your account."
            title={hasFilters ? "Filtered Notes" : "Note Library"}
          />

          {notes.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
              {notes.map((note) => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          ) : (
            <EmptyState
              description={
                hasFilters
                  ? "No notes match this search or course filter. Reset filters or create a new note."
                  : "Create your first note to start building a searchable academic reference system."
              }
              title={hasFilters ? "No matching notes" : "No notes yet"}
            />
          )}
        </div>

        <Card className="h-fit xl:sticky xl:top-28">
          <CardHeader>
            <CardTitle>Create Note</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              Keep it lightweight: title, optional course, tags, and the core idea.
            </p>
          </CardHeader>
          <CardContent>
            <NoteForm
              action={createNoteAction}
              courses={courses}
              pendingLabel="Creating..."
              submitLabel="Create Note"
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
