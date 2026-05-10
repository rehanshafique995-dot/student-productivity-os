import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyPlanBoard } from "@/components/weekly-plan/weekly-plan-board";
import { WeeklyPlanForm } from "@/components/weekly-plan/weekly-plan-form";
import { getAssignmentsForCurrentUser } from "@/lib/assignments/queries";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";
import { createWeeklyPlanItemAction } from "@/lib/weekly-plan/actions";
import {
  formatWeekRange,
  getCurrentWeekRange
} from "@/lib/weekly-plan/date";
import { getWeeklyPlanItemsForCurrentUser } from "@/lib/weekly-plan/queries";

export default async function WeeklyPlanPage() {
  const week = getCurrentWeekRange();
  const courses = await getCoursesForCurrentUser();
  const assignments = await getAssignmentsForCurrentUser();
  const items = await getWeeklyPlanItemsForCurrentUser(
    week.weekStart,
    week.weekEnd
  );
  const completedCount = items.filter((item) => item.status === "completed").length;
  const plannedCount = items.length - completedCount;
  const linkedCount = items.filter(
    (item) => item.courseId || item.assignmentId
  ).length;
  const completionRate =
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <PageHeader
        description="Plan the current week from Monday to Sunday with optional course and assignment links."
        eyebrow="Planning"
        title="Weekly Plan"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description={formatWeekRange(week.weekStart, week.weekEnd)}
          title="Planned Items"
          value={`${items.length}`}
        />
        <StatCard
          description="Marked complete this week."
          title="Completed"
          tone={completedCount > 0 ? "success" : "default"}
          value={`${completedCount}`}
        />
        <StatCard
          description="Still waiting for attention."
          title="Remaining"
          tone={plannedCount > 0 ? "warning" : "success"}
          value={`${plannedCount}`}
        />
        <StatCard
          description={`${linkedCount} linked to courses or assignments.`}
          title="Completion Rate"
          value={`${completionRate}%`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-5">
          <SectionHeader
            description="A simple board for the current week. Add items from the form and mark them complete as you go."
            title="Monday to Sunday"
          />
          {items.length > 0 ? (
            <WeeklyPlanBoard days={week.days} items={items} />
          ) : (
            <div className="space-y-5">
              <EmptyState
                description="Create your first weekly plan item to start organizing the week."
                title="No plan items yet"
              />
              <WeeklyPlanBoard days={week.days} items={items} />
            </div>
          )}
        </div>

        <Card className="h-fit xl:sticky xl:top-28">
          <CardHeader>
            <CardTitle>Add Plan Item</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              Choose a day in the current week, then optionally connect a course
              or assignment.
            </p>
          </CardHeader>
          <CardContent>
            <WeeklyPlanForm
              action={createWeeklyPlanItemAction}
              assignments={assignments}
              courses={courses}
              days={week.days}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
