import type { Deadline, DeadlineType } from "@/lib/deadlines/types";
import { cn } from "@/lib/utils";

const typeLabels = {
  assignment: "Assignment",
  quiz: "Quiz",
  exam: "Exam",
  project: "Project",
  personal: "Personal"
} as const;

const typeClasses = {
  assignment: "border-primary/20 bg-primary/10 text-primary",
  quiz: "border-success/20 bg-success/10 text-success",
  exam: "border-destructive/25 bg-destructive/12 text-destructive",
  project: "border-warning/30 bg-warning/18 text-[color:var(--warning-deep)]",
  personal: "border-border bg-accent text-accent-foreground"
} as const;

export function DeadlineTypeBadge({ type }: { type: DeadlineType }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        typeClasses[type]
      )}
    >
      {typeLabels[type]}
    </span>
  );
}

export function DeadlineSourceBadge({ source }: { source: Deadline["source"] }) {
  return (
    <span className="inline-flex rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold text-muted-foreground">
      {source === "assignment" ? "Synced" : "Manual"}
    </span>
  );
}

export function DeadlineOverdueBadge() {
  return (
    <span className="inline-flex rounded-full border border-destructive/25 bg-destructive/12 px-2.5 py-1 text-xs font-semibold text-destructive">
      Overdue
    </span>
  );
}

export function DeadlineCompletedBadge() {
  return (
    <span className="inline-flex rounded-full border border-success/20 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
      Completed
    </span>
  );
}

export function getDeadlineTypeLabel(type: DeadlineType) {
  return typeLabels[type];
}
