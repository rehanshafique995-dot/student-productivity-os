import { AssignmentCard } from "@/components/assignments/assignment-card";
import { AssignmentFilterBar } from "@/components/assignments/assignment-filter-bar";
import { AssignmentForm } from "@/components/assignments/assignment-form";
import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createAssignmentAction } from "@/lib/assignments/actions";
import { isAssignmentOverdue } from "@/lib/assignments/date";
import { getAssignmentsForCurrentUser } from "@/lib/assignments/queries";
import { parseAssignmentFilters } from "@/lib/assignments/validation";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";

type AssignmentsPageProps = {
  searchParams: Promise<{
    courseId?: string | string[];
    status?: string | string[];
    priority?: string | string[];
  }>;
};

export default async function AssignmentsPage({
  searchParams
}: AssignmentsPageProps) {
  const filters = parseAssignmentFilters(await searchParams);
  const courses = await getCoursesForCurrentUser();
  const allAssignments = await getAssignmentsForCurrentUser();
  const assignments = await getAssignmentsForCurrentUser(filters);
  const overdueCount = allAssignments.filter((assignment) =>
    isAssignmentOverdue(assignment.dueDate, assignment.status)
  ).length;
  const activeCount = allAssignments.filter(
    (assignment) => assignment.status !== "completed"
  ).length;
  const completedCount = allAssignments.filter(
    (assignment) => assignment.status === "completed"
  ).length;
  const hasFilters = Boolean(filters.courseId || filters.status || filters.priority);

  return (
    <div className="space-y-8">
      <PageHeader
        description="Track due dates, priorities, status, and optional course links for your academic work."
        eyebrow="Tasks"
        title="Assignments"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description="Assignments saved to your private workspace."
          title="Total"
          value={`${allAssignments.length}`}
        />
        <StatCard
          description="Pending or in-progress work."
          title="Active"
          value={`${activeCount}`}
        />
        <StatCard
          description="Past due and not completed."
          title="Overdue"
          tone={overdueCount > 0 ? "danger" : "success"}
          value={`${overdueCount}`}
        />
        <StatCard
          description="Marked complete."
          title="Completed"
          tone="success"
          value={`${completedCount}`}
        />
      </section>

      <AssignmentFilterBar courses={courses} filters={filters} />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
        <div className="space-y-5">
          <SectionHeader
            description="Filters apply to your assignments only. Overdue items are highlighted automatically."
            title={hasFilters ? "Filtered Assignments" : "Assignment List"}
          />
          {assignments.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
              {assignments.map((assignment) => (
                <AssignmentCard assignment={assignment} key={assignment.id} />
              ))}
            </div>
          ) : (
            <EmptyState
              description={
                hasFilters
                  ? "No assignments match these filters. Reset filters or create a new assignment."
                  : "Create your first assignment to start tracking academic work by due date, status, and priority."
              }
              title={hasFilters ? "No matching assignments" : "No assignments yet"}
            />
          )}
        </div>

        <Card className="h-fit xl:sticky xl:top-28">
          <CardHeader>
            <CardTitle>Create Assignment</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              Link a course if it helps. Assignments can also stand alone.
            </p>
          </CardHeader>
          <CardContent>
            <AssignmentForm
              action={createAssignmentAction}
              courses={courses}
              pendingLabel="Creating..."
              submitLabel="Create Assignment"
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
