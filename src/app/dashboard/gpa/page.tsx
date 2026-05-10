import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { GpaRecordCard } from "@/components/gpa/gpa-record-card";
import { GpaRecordForm } from "@/components/gpa/gpa-record-form";
import { GpaTrendChart } from "@/components/gpa/gpa-trend-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  buildGpaTrend,
  calculateCumulativeGpa,
  formatGpa
} from "@/lib/gpa/calculations";
import { createGpaRecordAction } from "@/lib/gpa/actions";
import { getGpaRecordsForCurrentUser } from "@/lib/gpa/queries";

export default async function GpaPage() {
  const records = await getGpaRecordsForCurrentUser();
  const cumulativeSummary = calculateCumulativeGpa(records);
  const trendData = buildGpaTrend(records);
  const latestRecord = records[0];
  const totalCourses = records.reduce(
    (sum, record) => sum + record.entries.length,
    0
  );

  return (
    <div className="space-y-8">
      <PageHeader
        description="Track semester GPA and cumulative GPA using credit-hour weighted grade points."
        eyebrow="Performance"
        title="GPA"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description="Weighted across every saved semester."
          title="Cumulative GPA"
          tone={cumulativeSummary.gpa !== null ? "success" : "default"}
          value={formatGpa(cumulativeSummary.gpa)}
        />
        <StatCard
          description="Most recently created semester record."
          title="Latest Semester"
          value={latestRecord ? formatGpa(latestRecord.semesterGpa) : "N/A"}
        />
        <StatCard
          description="Credit hours included in GPA math."
          title="Total Credits"
          value={`${cumulativeSummary.totalCredits}`}
        />
        <StatCard
          description="Course rows across all semesters."
          title="Tracked Courses"
          value={`${totalCourses}`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>GPA Trend</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Semester GPA and cumulative GPA are calculated from saved course
                rows only.
              </p>
            </CardHeader>
            <CardContent>
              {trendData.length > 0 ? (
                <GpaTrendChart data={trendData} />
              ) : (
                <EmptyState
                  className="min-h-64"
                  description="Create your first semester record to draw the GPA trend."
                  title="No GPA trend yet"
                />
              )}
            </CardContent>
          </Card>

          <section className="space-y-5">
            <SectionHeader
              description="Each semester stores course rows and derives GPA from credit hours and grade points."
              title="Semester Records"
            />
            {records.length > 0 ? (
              <div className="grid gap-5">
                {records.map((record) => (
                  <GpaRecordCard key={record.id} record={record} />
                ))}
              </div>
            ) : (
              <EmptyState
                description="Add course grades for a semester to start tracking performance."
                title="No GPA records yet"
              />
            )}
          </section>
        </div>

        <div className="space-y-6">
          <Card className="h-fit xl:sticky xl:top-28">
            <CardHeader>
              <CardTitle>Create Semester Record</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Add the semester once, then include each course with credits,
                grade, and grade points.
              </p>
            </CardHeader>
            <CardContent>
              <GpaRecordForm action={createGpaRecordAction} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Calculation Logic</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Semester GPA equals total quality points divided by total credit
                hours.
              </p>
              <p>
                Quality points are calculated as credit hours multiplied by grade
                points for each course. Cumulative GPA uses the same formula
                across all saved semesters.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
