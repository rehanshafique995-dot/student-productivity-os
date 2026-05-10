import type {
  AssignmentPriority,
  AssignmentStatus
} from "@/lib/assignments/types";
import { cn } from "@/lib/utils";

const priorityClasses = {
  low: "border-success/20 bg-success/10 text-success",
  medium: "border-warning/30 bg-warning/18 text-[color:var(--warning-deep)]",
  high: "border-destructive/25 bg-destructive/12 text-destructive"
} as const;

const statusClasses = {
  pending: "border-border bg-accent text-accent-foreground",
  in_progress: "border-primary/20 bg-primary/10 text-primary",
  completed: "border-success/20 bg-success/10 text-success"
} as const;

const priorityLabels = {
  low: "Low",
  medium: "Medium",
  high: "High"
} as const;

const statusLabels = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed"
} as const;

export function PriorityBadge({ priority }: { priority: AssignmentPriority }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        priorityClasses[priority]
      )}
    >
      {priorityLabels[priority]}
    </span>
  );
}

export function StatusBadge({ status }: { status: AssignmentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold",
        statusClasses[status]
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

export function OverdueBadge() {
  return (
    <span className="inline-flex rounded-full border border-destructive/25 bg-destructive/12 px-2.5 py-1 text-xs font-semibold text-destructive">
      Overdue
    </span>
  );
}

export function getPriorityLabel(priority: AssignmentPriority) {
  return priorityLabels[priority];
}

export function getStatusLabel(status: AssignmentStatus) {
  return statusLabels[status];
}
