import { WeeklyPlanItemCard } from "@/components/weekly-plan/weekly-plan-item-card";
import { groupItemsByDay } from "@/lib/weekly-plan/date";
import type { WeekDay, WeeklyPlanItem } from "@/lib/weekly-plan/types";

type WeeklyPlanBoardProps = {
  days: WeekDay[];
  items: WeeklyPlanItem[];
};

export function WeeklyPlanBoard({ days, items }: WeeklyPlanBoardProps) {
  const groupedItems = groupItemsByDay(items, days);

  return (
    <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
      {groupedItems.map(({ day, items: dayItems }) => (
        <section
          className="min-w-0 rounded-[24px] border border-slate-200/75 bg-white/82 p-4 shadow-[0_28px_80px_-56px_rgba(15,23,42,0.42)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-white/[0.06] dark:shadow-[0_34px_120px_-68px_rgba(0,0,0,0.92)] sm:p-5"
          key={day.dateKey}
        >
          <div className="mb-5 flex items-center justify-between gap-4 rounded-[18px] border border-slate-200/70 bg-white/62 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.045]">
            <div className="min-w-0">
              <h2 className="font-heading text-xl font-semibold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                {day.shortLabel}
              </h2>
              <p className="mt-1 text-sm font-semibold text-muted-foreground">
                {day.displayDate}
              </p>
            </div>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 font-mono text-sm font-semibold text-blue-600 dark:text-[#BFDBFE]">
              {dayItems.length}
            </span>
          </div>

          {dayItems.length > 0 ? (
            <div className="space-y-3">
              {dayItems.map((item) => (
                <WeeklyPlanItemCard item={item} key={item.id} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-40 items-center justify-center rounded-[20px] border border-dashed border-slate-200/80 bg-white/42 px-5 text-center dark:border-white/[0.1] dark:bg-white/[0.035]">
              <p className="max-w-40 text-sm leading-6 text-muted-foreground">
                Nothing planned yet. Add a task when this day needs structure.
              </p>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
