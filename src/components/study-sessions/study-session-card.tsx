import { Card, CardContent } from "@/components/ui/card";
import {
  formatDuration,
  formatSessionDate
} from "@/lib/study-sessions/date";
import type { StudySession } from "@/lib/study-sessions/types";

type StudySessionCardProps = {
  session: StudySession;
};

export function StudySessionCard({ session }: StudySessionCardProps) {
  const accentColor = session.course?.color ?? "var(--primary)";

  return (
    <Card className="relative overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ backgroundColor: accentColor }}
      />
      <CardContent className="space-y-4 p-5 pl-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
              {session.course
                ? `${session.course.courseCode} Study`
                : "Study Session"}
            </h3>
            <p className="text-sm font-semibold text-muted-foreground">
              {formatSessionDate(session.date)}
            </p>
          </div>
          <div className="rounded-[14px] border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-right">
            <p className="font-mono text-lg font-semibold text-foreground">
              {formatDuration(session.durationMinutes)}
            </p>
            <p className="text-xs font-semibold text-muted-foreground">logged</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <SessionBadge
            label={
              session.course
                ? `${session.course.courseCode} - ${session.course.courseName}`
                : "No course"
            }
          />
          <SessionBadge
            label={
              session.focusRating ? `Focus ${session.focusRating}/5` : "Unrated"
            }
          />
        </div>

        {session.notes ? (
          <p className="text-sm leading-6 text-muted-foreground">{session.notes}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}

function SessionBadge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-slate-200/70 bg-white/55 px-2.5 py-1 text-xs font-semibold text-muted-foreground dark:border-white/[0.08] dark:bg-white/[0.04]">
      {label}
    </span>
  );
}
