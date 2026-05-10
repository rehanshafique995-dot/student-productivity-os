import Link from "next/link";

import { DeleteCourseButton } from "@/components/courses/delete-course-button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Course } from "@/lib/courses/types";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const color = course.color ?? "var(--primary)";

  return (
    <Card className="relative flex h-full flex-col overflow-hidden transition-all duration-200 hover:border-blue-400/30 hover:shadow-[0_30px_80px_-50px_rgba(96,165,250,0.28)] dark:hover:border-[#60A5FA]/35">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: color }}
      />
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <span className="inline-flex rounded-full border border-slate-200/80 bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase dark:border-white/[0.12] dark:bg-white/[0.06]">
              {course.courseCode}
            </span>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
              {course.courseName}
            </h2>
          </div>
          <span
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 rounded-full"
            style={{ backgroundColor: color }}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="grid grid-cols-2 gap-3">
          <CourseFact label="Semester" value={course.semester} />
          <CourseFact label="Credits" value={`${course.creditHours}`} />
        </div>
        <CourseFact
          label="Instructor"
          value={course.instructorName ?? "Not set"}
        />
        {course.description ? (
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {course.description}
          </p>
        ) : (
          <p className="text-sm leading-6 text-muted-foreground">
            No description yet.
          </p>
        )}
      </CardContent>
      <CardFooter className="mt-auto flex-wrap">
        <Link
          className="inline-flex h-10 items-center justify-center rounded-[12px] bg-primary px-4 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:-translate-y-0.5 hover:bg-primary/90"
          href={`/dashboard/courses/${course.id}`}
        >
          Open
        </Link>
        <Link
          className="inline-flex h-10 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
          href={`/dashboard/courses/${course.id}/edit`}
        >
          Edit
        </Link>
        <DeleteCourseButton courseId={course.id} courseName={course.courseName} />
      </CardFooter>
    </Card>
  );
}

function CourseFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-slate-200/70 bg-white/55 p-3 dark:border-white/[0.08] dark:bg-white/[0.04]">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
