import Link from "next/link";

import {
  OverdueBadge,
  PriorityBadge,
  StatusBadge
} from "@/components/assignments/assignment-badges";
import { CompleteAssignmentButton } from "@/components/assignments/complete-assignment-button";
import { DeleteAssignmentButton } from "@/components/assignments/delete-assignment-button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { formatDueDate, isAssignmentOverdue } from "@/lib/assignments/date";
import type { Assignment } from "@/lib/assignments/types";
import { cn } from "@/lib/utils";

type AssignmentCardProps = {
  assignment: Assignment;
};

export function AssignmentCard({ assignment }: AssignmentCardProps) {
  const isOverdue = isAssignmentOverdue(assignment.dueDate, assignment.status);
  const courseColor = assignment.course?.color ?? "var(--primary)";

  return (
    <Card
      className={cn(
        "relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:border-blue-400/30 hover:shadow-[0_30px_80px_-50px_rgba(96,165,250,0.28)] dark:hover:border-[#60A5FA]/35",
        isOverdue && "border-destructive/35 bg-[linear-gradient(180deg,rgba(244,63,94,0.1),rgba(255,255,255,0.82)_34%)] dark:bg-[linear-gradient(180deg,rgba(244,63,94,0.12),rgba(255,255,255,0.06)_38%)]"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: isOverdue ? "var(--destructive)" : courseColor }}
      />
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap gap-2">
              <PriorityBadge priority={assignment.priority} />
              <StatusBadge status={assignment.status} />
              {isOverdue ? <OverdueBadge /> : null}
            </div>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {assignment.title}
            </h2>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <AssignmentFact label="Due" value={formatDueDate(assignment.dueDate)} />
          <AssignmentFact
            label="Course"
            value={
              assignment.course
                ? assignment.course.courseCode
                : "Unassigned"
            }
          />
        </div>
        {assignment.marksWeight !== null ? (
          <AssignmentFact
            label="Marks Weight"
            value={`${assignment.marksWeight}%`}
          />
        ) : null}
        {assignment.description ? (
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {assignment.description}
          </p>
        ) : (
          <p className="text-sm leading-6 text-muted-foreground">
            No description yet.
          </p>
        )}
      </CardContent>
      <CardFooter className="mt-auto flex-wrap">
        {assignment.status !== "completed" ? (
          <CompleteAssignmentButton assignmentId={assignment.id} />
        ) : null}
        <Link
          className="inline-flex h-10 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
          href={`/dashboard/assignments/${assignment.id}/edit`}
        >
          Edit
        </Link>
        <DeleteAssignmentButton
          assignmentId={assignment.id}
          assignmentTitle={assignment.title}
        />
      </CardFooter>
    </Card>
  );
}

function AssignmentFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-slate-200/70 bg-white/55 p-3 dark:border-white/[0.08] dark:bg-white/[0.04]">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
