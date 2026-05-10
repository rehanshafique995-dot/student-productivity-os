import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatGpa } from "@/lib/gpa/calculations";
import type { GpaRecord } from "@/lib/gpa/types";

type GpaRecordCardProps = {
  record: GpaRecord;
};

export function GpaRecordCard({ record }: GpaRecordCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>{record.semester}</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              {record.entries.length} course{record.entries.length === 1 ? "" : "s"} tracked
            </p>
          </div>
          <div className="rounded-[16px] border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-right text-emerald-600 dark:text-[#86EFAC]">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase">
              Semester GPA
            </p>
            <p className="font-mono text-2xl font-semibold">
              {formatGpa(record.semesterGpa)}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <GpaFact label="Credits" value={`${record.totalCredits}`} />
          <GpaFact
            label="Quality Points"
            value={record.totalQualityPoints.toFixed(2)}
          />
        </div>

        <div className="overflow-hidden rounded-[16px] border border-slate-200/70 dark:border-white/[0.08]">
          <div className="hidden grid-cols-[minmax(0,1.5fr)_0.7fr_0.7fr_0.9fr] gap-3 bg-white/55 px-4 py-3 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase dark:bg-white/[0.04] sm:grid">
            <span>Course</span>
            <span>Credits</span>
            <span>Grade</span>
            <span>Points</span>
          </div>
          <div className="divide-y divide-slate-200/70 dark:divide-white/[0.08]">
            {record.entries.map((entry) => (
              <div
                className="grid gap-2 px-4 py-3 text-sm sm:grid-cols-[minmax(0,1.5fr)_0.7fr_0.7fr_0.9fr] sm:gap-3"
                key={entry.id}
              >
                <p className="font-semibold text-foreground">{entry.courseName}</p>
                <MobileLabel label="Credits" value={`${entry.creditHours}`} />
                <MobileLabel label="Grade" value={entry.grade} />
                <MobileLabel label="Grade Points" value={entry.gradePoints.toFixed(2)} />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function GpaFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-slate-200/70 bg-white/55 p-3 dark:border-white/[0.08] dark:bg-white/[0.04]">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 font-mono text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function MobileLabel({ label, value }: { label: string; value: string }) {
  return (
    <p className="flex justify-between gap-4 text-muted-foreground sm:block sm:text-foreground">
      <span className="font-semibold sm:hidden">{label}</span>
      <span>{value}</span>
    </p>
  );
}
