import Link from "next/link";

import { DeleteCourseButton } from "@/components/courses/delete-course-button";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Course } from "@/lib/courses/types";

type CourseDetailPanelProps = {
  course: Course;
};

export function CourseDetailPanel({ course }: CourseDetailPanelProps) {
  const color = course.color ?? "var(--primary)";

  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
              href="/dashboard/courses"
            >
              Back To Courses
            </Link>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary/90"
              href={`/dashboard/courses/${course.id}/edit`}
            >
              Edit Course
            </Link>
            <DeleteCourseButton courseId={course.id} courseName={course.courseName} />
          </>
        }
        description={course.description ?? "Course workspace details and ownership-safe controls."}
        eyebrow={course.courseCode}
        title={course.courseName}
      />

      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="overflow-hidden">
          <span
            aria-hidden="true"
            className="block h-2"
            style={{ backgroundColor: color }}
          />
          <CardHeader>
            <CardTitle>Course Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <DetailFact label="Course Code" value={course.courseCode} />
            <DetailFact label="Semester" value={course.semester} />
            <DetailFact label="Credit Hours" value={`${course.creditHours}`} />
            <DetailFact
              label="Instructor"
              value={course.instructorName ?? "Not set"}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-7 text-muted-foreground">
              {course.description ??
                "No description has been added yet. Use edit to capture course goals, office hours, lab notes, or other context."}
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function DetailFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-border bg-accent/55 p-4">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
