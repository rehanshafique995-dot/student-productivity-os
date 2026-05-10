import { DeadlineCalendar } from "@/components/deadlines/deadline-calendar";
import { DeadlineCard } from "@/components/deadlines/deadline-card";
import { ManualDeadlineForm } from "@/components/deadlines/manual-deadline-form";
import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createManualDeadlineAction } from "@/lib/deadlines/actions";
import {
  isDeadlineOverdue,
  isUpcomingDeadline
} from "@/lib/deadlines/date";
import { getDeadlinesForCurrentUser } from "@/lib/deadlines/queries";

export default async function DeadlinesPage() {
  const deadlines = await getDeadlinesForCurrentUser();
  const upcomingDeadlines = deadlines
    .filter(isUpcomingDeadline)
    .slice(0, 4);
  const overdueCount = deadlines.filter(isDeadlineOverdue).length;
  const assignmentDeadlineCount = deadlines.filter(
    (deadline) => deadline.source === "assignment"
  ).length;
  const manualDeadlineCount = deadlines.filter(
    (deadline) => deadline.source === "manual"
  ).length;

  return (
    <div className="space-y-8">
      <PageHeader
        description="See assignment due dates and manual deadlines together without building a heavy calendar system."
        eyebrow="Visibility"
        title="Deadlines"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description="Assignment and manual deadlines combined."
          title="Total"
          value={`${deadlines.length}`}
        />
        <StatCard
          description="Due within the next seven days."
          title="Upcoming"
          tone="warning"
          value={`${deadlines.filter(isUpcomingDeadline).length}`}
        />
        <StatCard
          description="Past due and not completed."
          title="Overdue"
          tone={overdueCount > 0 ? "danger" : "success"}
          value={`${overdueCount}`}
        />
        <StatCard
          description={`${assignmentDeadlineCount} assignment, ${manualDeadlineCount} manual.`}
          title="Sources"
          value={`${assignmentDeadlineCount + manualDeadlineCount}`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-8">
          <section className="space-y-5">
            <SectionHeader
              description="The nearest incomplete deadlines for the next seven days."
              title="Upcoming Deadlines"
            />
            {upcomingDeadlines.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {upcomingDeadlines.map((deadline) => (
                  <DeadlineCard compact deadline={deadline} key={deadline.id} />
                ))}
              </div>
            ) : (
              <EmptyState
                className="min-h-56"
                description="Nothing incomplete is due in the next seven days."
                title="No upcoming pressure"
              />
            )}
          </section>

          <section className="space-y-5">
            <SectionHeader
              description="Assignment deadlines are synced from Assignments. Manual deadlines are created here."
              title="Deadline List"
            />
            {deadlines.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {deadlines.map((deadline) => (
                  <DeadlineCard deadline={deadline} key={deadline.id} />
                ))}
              </div>
            ) : (
              <EmptyState
                description="Create a manual deadline or add assignment due dates to populate this view."
                title="No deadlines scheduled"
              />
            )}
          </section>
        </div>

        <div className="space-y-6">
          <Card className="h-fit xl:sticky xl:top-28">
            <CardHeader>
              <CardTitle>Create Manual Deadline</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Use this for quizzes, exams, projects, and personal academic dates.
              </p>
            </CardHeader>
            <CardContent>
              <ManualDeadlineForm action={createManualDeadlineAction} />
            </CardContent>
          </Card>
        </div>
      </section>

      <DeadlineCalendar deadlines={deadlines} />
    </div>
  );
}
