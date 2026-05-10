import Link from "next/link";

import {
  DeadlineCompletedBadge,
  DeadlineOverdueBadge,
  DeadlineSourceBadge,
  DeadlineTypeBadge
} from "@/components/deadlines/deadline-badges";
import { Card, CardContent } from "@/components/ui/card";
import { formatDeadlineDate, isDeadlineOverdue } from "@/lib/deadlines/date";
import type { Deadline } from "@/lib/deadlines/types";
import { cn } from "@/lib/utils";

type DeadlineCardProps = {
  deadline: Deadline;
  compact?: boolean;
};

export function DeadlineCard({ deadline, compact = false }: DeadlineCardProps) {
  const isOverdue = isDeadlineOverdue(deadline);
  const accentColor =
    isOverdue ? "var(--destructive)" : deadline.course?.color ?? "var(--primary)";

  return (
    <Card
      className={cn(
        "relative overflow-hidden",
        isOverdue && "border-destructive/35 bg-[linear-gradient(180deg,rgba(244,63,94,0.1),rgba(255,255,255,0.82)_38%)] dark:bg-[linear-gradient(180deg,rgba(244,63,94,0.12),rgba(255,255,255,0.06)_40%)]",
        compact && "shadow-none"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ backgroundColor: accentColor }}
      />
      <CardContent className={cn("space-y-4 p-5 pl-6", compact && "p-4 pl-5")}>
        <div className="flex flex-wrap gap-2">
          <DeadlineTypeBadge type={deadline.type} />
          <DeadlineSourceBadge source={deadline.source} />
          {deadline.isCompleted ? <DeadlineCompletedBadge /> : null}
          {isOverdue ? <DeadlineOverdueBadge /> : null}
        </div>
        <div className="space-y-1">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
            {deadline.title}
          </h3>
          <p className="text-sm font-semibold text-muted-foreground">
            {formatDeadlineDate(deadline.dueDate)}
          </p>
        </div>
        {deadline.course ? (
          <p className="text-sm leading-6 text-muted-foreground">
            {deadline.course.courseCode} - {deadline.course.courseName}
          </p>
        ) : null}
        {deadline.description && !compact ? (
          <p className="text-sm leading-6 text-muted-foreground">
            {deadline.description}
          </p>
        ) : null}
        {deadline.assignmentId ? (
          <Link
            className="inline-flex text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            href={`/dashboard/assignments/${deadline.assignmentId}/edit`}
          >
            Open Assignment
          </Link>
        ) : null}
      </CardContent>
    </Card>
  );
}
