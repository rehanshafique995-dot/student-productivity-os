import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { StudyHoursByDayChart } from "@/components/study-sessions/study-hours-by-day-chart";
import { StudySessionCard } from "@/components/study-sessions/study-session-card";
import { StudySessionForm } from "@/components/study-sessions/study-session-form";
import { StudyTimeByCourseChart } from "@/components/study-sessions/study-time-by-course-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";
import { createStudySessionAction } from "@/lib/study-sessions/actions";
import {
  buildWeeklyStudySummary,
  formatDuration,
  formatWeekRange
} from "@/lib/study-sessions/date";
import { getStudySessionsForCurrentUser } from "@/lib/study-sessions/queries";

export default async function StudySessionsPage() {
  const courses = await getCoursesForCurrentUser();
  const sessions = await getStudySessionsForCurrentUser();
  const weeklySummary = buildWeeklyStudySummary(sessions);
  const recentSessions = sessions.slice(0, 8);
  const hasWeeklyData = weeklySummary.sessionCount > 0;

  return (
    <div className="space-y-8">
      <PageHeader
        description="Log focused study time manually and see weekly effort by day and course."
        eyebrow="Focus"
        title="Study Sessions"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description={formatWeekRange(
            weeklySummary.weekStart,
            weeklySummary.weekEnd
          )}
          title="This Week"
          tone={weeklySummary.totalMinutes > 0 ? "success" : "default"}
          value={formatDuration(weeklySummary.totalMinutes)}
        />
        <StatCard
          description="Rated sessions this week."
          title="Average Focus"
          value={
            weeklySummary.averageFocus === null
              ? "N/A"
              : `${weeklySummary.averageFocus}/5`
          }
        />
        <StatCard
          description="Manual entries in the current week."
          title="Weekly Sessions"
          value={`${weeklySummary.sessionCount}`}
        />
        <StatCard
          description="Course with the most logged time this week."
          title="Top Course"
          value={weeklySummary.topCourseLabel}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-8">
          <section className="grid gap-6 2xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Study Hours by Day</CardTitle>
                <p className="text-sm leading-6 text-muted-foreground">
                  Current week, Monday through Sunday.
                </p>
              </CardHeader>
              <CardContent>
                {hasWeeklyData ? (
                  <StudyHoursByDayChart data={weeklySummary.dayTotals} />
                ) : (
                  <EmptyState
                    className="min-h-64"
                    description="Log a study session this week to draw the daily chart."
                    title="No weekly study time yet"
                  />
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Study Time by Course</CardTitle>
                <p className="text-sm leading-6 text-muted-foreground">
                  Course-linked and unassigned time for the current week.
                </p>
              </CardHeader>
              <CardContent>
                {weeklySummary.courseTotals.length > 0 ? (
                  <StudyTimeByCourseChart data={weeklySummary.courseTotals} />
                ) : (
                  <EmptyState
                    className="min-h-64"
                    description="Link sessions to courses to see where your effort is going."
                    title="No course time yet"
                  />
                )}
              </CardContent>
            </Card>
          </section>

          <section className="space-y-5">
            <SectionHeader
              description="Recent manual entries are ordered by study date."
              title="Session History"
            />
            {recentSessions.length > 0 ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {recentSessions.map((session) => (
                  <StudySessionCard key={session.id} session={session} />
                ))}
              </div>
            ) : (
              <EmptyState
                description="Log your first manual study session to start tracking consistency and effort."
                title="No study sessions yet"
              />
            )}
          </section>
        </div>

        <Card className="h-fit xl:sticky xl:top-28">
          <CardHeader>
            <CardTitle>Log Study Session</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              Course is optional. Duration and date are required so summaries stay
              accurate.
            </p>
          </CardHeader>
          <CardContent>
            <StudySessionForm
              action={createStudySessionAction}
              courses={courses}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
