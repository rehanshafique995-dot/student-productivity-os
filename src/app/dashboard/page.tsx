import Link from "next/link";
import type { ReactNode } from "react";

import {
  OverdueBadge,
  PriorityBadge,
  StatusBadge
} from "@/components/assignments/assignment-badges";
import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { StatCard } from "@/components/core/stat-card";
import { AssignmentStatusChart } from "@/components/dashboard/assignment-status-chart";
import { DeadlineCard } from "@/components/deadlines/deadline-card";
import { GpaTrendChart } from "@/components/gpa/gpa-trend-chart";
import { StudyHoursByDayChart } from "@/components/study-sessions/study-hours-by-day-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyPlanItemCard } from "@/components/weekly-plan/weekly-plan-item-card";
import { formatDueDate, isAssignmentOverdue } from "@/lib/assignments/date";
import { getAssignmentsForCurrentUser } from "@/lib/assignments/queries";
import type { Assignment } from "@/lib/assignments/types";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";
import {
  getAssignmentStatusData,
  getPendingAssignments,
  getTodayDateKey,
  getUpcomingAssignments,
  hasDashboardData
} from "@/lib/dashboard/summary";
import { isUpcomingDeadline } from "@/lib/deadlines/date";
import { getDeadlinesForCurrentUser } from "@/lib/deadlines/queries";
import {
  buildGpaTrend,
  calculateCumulativeGpa,
  formatGpa
} from "@/lib/gpa/calculations";
import { getGpaRecordsForCurrentUser } from "@/lib/gpa/queries";
import {
  buildWeeklyStudySummary,
  formatDuration
} from "@/lib/study-sessions/date";
import { getStudySessionsForCurrentUser } from "@/lib/study-sessions/queries";
import {
  getCurrentWeekRange
} from "@/lib/weekly-plan/date";
import { getWeeklyPlanItemsForCurrentUser } from "@/lib/weekly-plan/queries";

export default async function DashboardOverviewPage() {
  const week = getCurrentWeekRange();
  const [
    courses,
    assignments,
    deadlines,
    studySessions,
    gpaRecords,
    weeklyItems
  ] = await Promise.all([
    getCoursesForCurrentUser(),
    getAssignmentsForCurrentUser(),
    getDeadlinesForCurrentUser(),
    getStudySessionsForCurrentUser(),
    getGpaRecordsForCurrentUser(),
    getWeeklyPlanItemsForCurrentUser(week.weekStart, week.weekEnd)
  ]);

  const pendingAssignments = getPendingAssignments(assignments);
  const upcomingAssignments = getUpcomingAssignments(assignments);
  const upcomingDeadlines = deadlines
    .filter(isUpcomingDeadline)
    .slice(0, 4);
  const weeklyStudy = buildWeeklyStudySummary(studySessions);
  const cumulativeGpa = calculateCumulativeGpa(gpaRecords);
  const gpaTrend = buildGpaTrend(gpaRecords);
  const todayDateKey = getTodayDateKey(week.days);
  const todaysPlan = weeklyItems.filter(
    (item) => item.plannedDate === todayDateKey
  );
  const assignmentStatusData = getAssignmentStatusData(assignments);
  const hasAnyData = hasDashboardData({
    courses,
    assignments,
    deadlines,
    studySessions,
    gpaRecords,
    weeklyItems
  });

  return (
    <div className="space-y-8">
      <PageHeader
        description="A real-time academic overview built from your courses, tasks, study logs, GPA records, and weekly plan."
        eyebrow="Overview"
        title="Main Dashboard"
      />

      {!hasAnyData ? (
        <EmptyState
          action={
            <Link
              className="inline-flex h-11 items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary/90"
              href="/dashboard/courses"
            >
              Add First Course
            </Link>
          }
          description="Start with a course, then add assignments, notes, study sessions, GPA records, or a weekly plan to light up the dashboard."
          title="Your dashboard is ready"
        />
      ) : null}

      <section className="grid gap-5 md:grid-cols-2 2xl:grid-cols-5">
        <StatCard
          description="Courses in your workspace."
          href="/dashboard/courses"
          title="Active Courses"
          value={`${courses.length}`}
        />
        <StatCard
          description="Not completed yet."
          href="/dashboard/assignments"
          title="Pending Assignments"
          tone={pendingAssignments.length > 0 ? "warning" : "success"}
          value={`${pendingAssignments.length}`}
        />
        <StatCard
          description="Due in the next seven days."
          href="/dashboard/deadlines"
          title="Upcoming Deadlines"
          tone={upcomingDeadlines.length > 0 ? "warning" : "success"}
          value={`${upcomingDeadlines.length}`}
        />
        <StatCard
          description="Logged Monday through Sunday."
          href="/dashboard/study-sessions"
          title="Study This Week"
          tone={weeklyStudy.totalMinutes > 0 ? "success" : "default"}
          value={formatDuration(weeklyStudy.totalMinutes)}
        />
        <StatCard
          description="Weighted cumulative GPA."
          href="/dashboard/gpa"
          title="Current GPA"
          tone={cumulativeGpa.gpa !== null ? "success" : "default"}
          value={formatGpa(cumulativeGpa.gpa)}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Study Hours by Day</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Current week study time from manual session logs.
              </p>
            </CardHeader>
            <CardContent>
              {weeklyStudy.totalMinutes > 0 ? (
                <StudyHoursByDayChart data={weeklyStudy.dayTotals} />
              ) : (
                <EmptyState
                  className="min-h-64"
                  description="Log a study session to see daily study hours."
                  title="No study hours this week"
                />
              )}
            </CardContent>
          </Card>

          <section className="grid gap-6 2xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Assignment Status</CardTitle>
                <p className="text-sm leading-6 text-muted-foreground">
                  Pending, in-progress, and completed assignment mix.
                </p>
              </CardHeader>
              <CardContent>
                {assignments.length > 0 ? (
                  <AssignmentStatusChart data={assignmentStatusData} />
                ) : (
                  <EmptyState
                    className="min-h-64"
                    description="Create assignments to populate status analytics."
                    title="No assignments yet"
                  />
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>GPA Trend</CardTitle>
                <p className="text-sm leading-6 text-muted-foreground">
                  Semester and cumulative GPA from saved GPA records.
                </p>
              </CardHeader>
              <CardContent>
                {gpaTrend.length > 0 ? (
                  <GpaTrendChart data={gpaTrend} />
                ) : (
                  <EmptyState
                    className="min-h-64"
                    description="Add GPA records to draw your performance trend."
                    title="No GPA records yet"
                  />
                )}
              </CardContent>
            </Card>
          </section>
        </div>

        <div className="space-y-6">
          <DashboardPanel
            actionHref="/dashboard/weekly-plan"
            actionLabel="Open Planner"
            title="Today's Plan"
          >
            {todaysPlan.length > 0 ? (
              <div className="space-y-3">
                {todaysPlan.map((item) => (
                  <WeeklyPlanItemCard item={item} key={item.id} />
                ))}
              </div>
            ) : (
              <EmptyState
                className="min-h-52"
                description="Add plan items for today to focus your next block."
                title="Nothing planned today"
              />
            )}
          </DashboardPanel>

          <DashboardPanel
            actionHref="/dashboard/assignments"
            actionLabel="View Assignments"
            title="Upcoming Assignments"
          >
            {upcomingAssignments.length > 0 ? (
              <div className="space-y-3">
                {upcomingAssignments.map((assignment) => (
                  <UpcomingAssignmentItem
                    assignment={assignment}
                    key={assignment.id}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                className="min-h-52"
                description="No incomplete assignments with upcoming due dates."
                title="No upcoming assignments"
              />
            )}
          </DashboardPanel>

          <DashboardPanel
            actionHref="/dashboard/deadlines"
            actionLabel="View Deadlines"
            title="Upcoming Deadlines"
          >
            {upcomingDeadlines.length > 0 ? (
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <DeadlineCard compact deadline={deadline} key={deadline.id} />
                ))}
              </div>
            ) : (
              <EmptyState
                className="min-h-52"
                description="Nothing incomplete is due in the next seven days."
                title="No upcoming deadlines"
              />
            )}
          </DashboardPanel>
        </div>
      </section>
    </div>
  );
}

function DashboardPanel({
  actionHref,
  actionLabel,
  children,
  title
}: {
  actionHref: string;
  actionLabel: string;
  children: ReactNode;
  title: string;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle>{title}</CardTitle>
          <Link
            className="text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            href={actionHref}
          >
            {actionLabel}
          </Link>
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function UpcomingAssignmentItem({ assignment }: { assignment: Assignment }) {
  const isOverdue = isAssignmentOverdue(assignment.dueDate, assignment.status);

  return (
    <article className="rounded-[18px] border border-slate-200/75 bg-white/72 p-4 shadow-[0_20px_54px_-44px_rgba(15,23,42,0.34)] backdrop-blur-xl dark:border-white/[0.1] dark:bg-white/[0.05]">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <PriorityBadge priority={assignment.priority} />
          <StatusBadge status={assignment.status} />
          {isOverdue ? <OverdueBadge /> : null}
        </div>
        <div className="space-y-1">
          <h3 className="font-heading text-base font-semibold text-foreground">
            {assignment.title}
          </h3>
          <p className="text-sm font-semibold text-muted-foreground">
            {formatDueDate(assignment.dueDate)}
          </p>
        </div>
        {assignment.course ? (
          <p className="text-sm leading-6 text-muted-foreground">
            {assignment.course.courseCode} - {assignment.course.courseName}
          </p>
        ) : null}
        <Link
          className="inline-flex text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          href={`/dashboard/assignments/${assignment.id}/edit`}
        >
          Open Assignment
        </Link>
      </div>
    </article>
  );
}
