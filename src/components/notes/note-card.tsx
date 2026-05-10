import Link from "next/link";

import { DeleteNoteButton } from "@/components/notes/delete-note-button";
import { PinNoteButton } from "@/components/notes/pin-note-button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Note } from "@/lib/notes/types";
import { cn } from "@/lib/utils";

type NoteCardProps = {
  note: Note;
};

export function NoteCard({ note }: NoteCardProps) {
  const courseColor = note.course?.color ?? "var(--primary)";

  return (
    <Card
      className={cn(
        "relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:border-blue-400/30 hover:shadow-[0_30px_80px_-50px_rgba(96,165,250,0.28)] dark:hover:border-[#60A5FA]/35",
        note.isPinned &&
          "border-warning/45 bg-[linear-gradient(180deg,rgba(245,158,11,0.13),rgba(255,255,255,0.82)_38%)] dark:bg-[linear-gradient(180deg,rgba(245,158,11,0.13),rgba(255,255,255,0.06)_40%)]"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: note.isPinned ? "var(--warning)" : courseColor }}
      />
      <CardHeader className="pb-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {note.isPinned ? <NoteBadge label="Pinned" tone="warning" /> : null}
            {note.course ? (
              <NoteBadge label={note.course.courseCode} tone="course" />
            ) : (
              <NoteBadge label="No course" tone="muted" />
            )}
          </div>
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {note.title}
            </h2>
            <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Updated {formatUpdatedAt(note.updatedAt)}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <p className="line-clamp-5 whitespace-pre-line text-sm leading-6 text-muted-foreground">
          {note.content}
        </p>

        {note.tags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {note.tags.map((tag) => (
              <span
                className="rounded-full border border-slate-200/70 bg-white/55 px-2.5 py-1 text-xs font-semibold text-muted-foreground dark:border-white/[0.08] dark:bg-white/[0.04]"
                key={tag}
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="mt-auto flex-wrap">
        <PinNoteButton isPinned={note.isPinned} noteId={note.id} />
        <Link
          className="inline-flex h-9 items-center justify-center rounded-xl border border-border bg-background px-3 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
          href={`/dashboard/notes/${note.id}`}
        >
          Edit
        </Link>
        <DeleteNoteButton noteId={note.id} noteTitle={note.title} />
      </CardFooter>
    </Card>
  );
}

function NoteBadge({
  label,
  tone
}: {
  label: string;
  tone: "warning" | "course" | "muted";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "warning" && "bg-warning/20 text-[color:var(--warning-deep)]",
        tone === "course" && "bg-primary/10 text-primary",
        tone === "muted" && "bg-muted text-muted-foreground"
      )}
    >
      {label}
    </span>
  );
}

function formatUpdatedAt(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "recently";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}
