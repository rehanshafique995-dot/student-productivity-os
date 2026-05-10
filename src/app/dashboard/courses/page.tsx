import { CourseCard } from "@/components/courses/course-card";
import { CourseForm } from "@/components/courses/course-form";
import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createCourseAction } from "@/lib/courses/actions";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";

export default async function CoursesPage() {
  const courses = await getCoursesForCurrentUser();
  const totalCreditHours = courses.reduce(
    (total, course) => total + course.creditHours,
    0
  );
  const semesters = new Set(courses.map((course) => course.semester));

  return (
    <div className="space-y-8">
      <PageHeader
        description="Create and manage the course records that future assignments, notes, study sessions, and GPA planning will connect to."
        eyebrow="Curriculum"
      title="Courses"
      />

      <section className="grid gap-5 md:grid-cols-3">
        <StatCard
          description="Courses saved to your private workspace."
          title="Courses"
          value={`${courses.length}`}
        />
        <StatCard
          description="Total load across listed courses."
          title="Credit Hours"
          tone="success"
          value={`${totalCreditHours}`}
        />
        <StatCard
          description="Distinct semester labels in use."
          title="Semesters"
          tone="warning"
          value={`${semesters.size}`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-5">
          <SectionHeader
            description="Only courses that belong to your signed-in account are shown here."
            title="Course List"
          />
          {courses.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {courses.map((course) => (
                <CourseCard course={course} key={course.id} />
              ))}
            </div>
          ) : (
            <EmptyState
              description="Create your first course to unlock course-linked workflows in later modules."
              title="No courses yet"
            />
          )}
        </div>

        <Card className="h-fit xl:sticky xl:top-28">
          <CardHeader>
            <CardTitle>Create Course</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">
              Add the course basics now. Assignments and notes will connect to these records later.
            </p>
          </CardHeader>
          <CardContent>
            <CourseForm
              action={createCourseAction}
              pendingLabel="Creating..."
              submitLabel="Create Course"
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
