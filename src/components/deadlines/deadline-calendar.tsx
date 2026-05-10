import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDateKey } from "@/lib/deadlines/date";
import type { CalendarDay, Deadline } from "@/lib/deadlines/types";
import { cn } from "@/lib/utils";

type DeadlineCalendarProps = {
  deadlines: Deadline[];
};

export function DeadlineCalendar({ deadlines }: DeadlineCalendarProps) {
  const today = new Date();
  const days = buildCalendarDays(today, deadlines);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {new Intl.DateTimeFormat("en", {
            month: "long",
            year: "numeric"
          }).format(today)}
        </CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">
          A simple month view for deadline density.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {days.map((day) => (
            <CalendarCell day={day} key={day.key} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function CalendarCell({ day }: { day: CalendarDay }) {
  return (
    <div
      className={cn(
        "min-h-20 rounded-[14px] border border-slate-200/70 bg-white/55 p-2 text-left dark:border-white/[0.08] dark:bg-white/[0.04]",
        !day.isCurrentMonth && "opacity-45",
        day.isToday && "border-blue-500/45 bg-blue-500/10"
      )}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="text-xs font-semibold text-foreground">{day.label}</span>
        {day.deadlines.length > 0 ? (
          <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
            {day.deadlines.length}
          </span>
        ) : null}
      </div>
      {day.deadlines.length > 0 ? (
        <div className="mt-2 space-y-1">
          {day.deadlines.slice(0, 2).map((deadline) => (
            <div
              className="truncate rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-[10px] font-semibold text-blue-600 dark:text-[#BFDBFE]"
              key={deadline.id}
            >
              {deadline.title}
            </div>
          ))}
          {day.deadlines.length > 2 ? (
            <p className="px-1 text-[10px] font-semibold text-muted-foreground">
              +{day.deadlines.length - 2} more
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function buildCalendarDays(referenceDate: Date, deadlines: Deadline[]) {
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const start = new Date(year, month, 1 - firstOfMonth.getDay());
  const deadlineMap = new Map<string, Deadline[]>();

  for (const deadline of deadlines) {
    const key = getDateKey(new Date(deadline.dueDate));
    deadlineMap.set(key, [...(deadlineMap.get(key) ?? []), deadline]);
  }

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = getDateKey(date);

    return {
      date,
      key,
      label: String(date.getDate()),
      isToday: key === getDateKey(referenceDate),
      isCurrentMonth: date.getMonth() === month,
      deadlines: deadlineMap.get(key) ?? []
    } satisfies CalendarDay;
  });
}
