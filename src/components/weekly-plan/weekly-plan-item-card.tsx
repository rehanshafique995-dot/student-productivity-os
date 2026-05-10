import Link from "next/link";

import { CompleteWeeklyPlanItemButton } from "@/components/weekly-plan/complete-weekly-plan-item-button";
import { formatPlannedDate } from "@/lib/weekly-plan/date";
import type { WeeklyPlanItem } from "@/lib/weekly-plan/types";
import { cn } from "@/lib/utils";

type WeeklyPlanItemCardProps = {
  item: WeeklyPlanItem;
};

export function WeeklyPlanItemCard({ item }: WeeklyPlanItemCardProps) {
  const isCompleted = item.status === "completed";
  const accentColor = item.course?.color ?? "var(--primary)";

  return (
    <article
      className={cn(
        "relative min-w-0 overflow-hidden rounded-[20px] border border-slate-200/75 bg-white/82 p-4 shadow-[0_24px_60px_-48px_rgba(15,23,42,0.38)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.06] dark:shadow-[0_28px_90px_-58px_rgba(0,0,0,0.8)]",
        isCompleted && "bg-slate-100/70 opacity-80 dark:bg-white/[0.04]"
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: isCompleted ? "var(--success)" : accentColor }}
      />
      <div className="min-w-0 space-y-4 pl-2">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <PlanBadge
              label={isCompleted ? "Completed" : "Planned"}
              tone={isCompleted ? "success" : "primary"}
            />
            {item.course ? <PlanBadge label={item.course.courseCode} /> : null}
          </div>
          <div className="space-y-1">
            <h3
              className={cn(
                "break-words font-heading text-base font-semibold leading-6 tracking-tight text-foreground",
                isCompleted && "line-through decoration-success/70"
              )}
            >
              {item.title}
            </h3>
            <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              {formatPlannedDate(item.plannedDate)}
            </p>
          </div>
        </div>

        {item.description ? (
          <p className="text-sm leading-6 text-muted-foreground">
            {item.description}
          </p>
        ) : null}

        {item.assignment ? (
          <Link
            className="inline-flex max-w-full break-words text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            href={`/dashboard/assignments/${item.assignment.id}/edit`}
          >
            Assignment: {item.assignment.title}
          </Link>
        ) : null}

        {!isCompleted ? (
          <CompleteWeeklyPlanItemButton itemId={item.id} />
        ) : null}
      </div>
    </article>
  );
}

function PlanBadge({
  label,
  tone = "muted"
}: {
  label: string;
  tone?: "muted" | "primary" | "success";
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "muted" && "border border-slate-200/70 bg-white/55 text-muted-foreground dark:border-white/[0.08] dark:bg-white/[0.04]",
        tone === "primary" && "border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-[#BFDBFE]",
        tone === "success" && "border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-[#86EFAC]"
      )}
    >
      {label}
    </span>
  );
}
