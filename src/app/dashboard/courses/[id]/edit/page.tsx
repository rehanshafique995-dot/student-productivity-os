import Link from "next/link";
import { notFound } from "next/navigation";

import { CourseForm } from "@/components/courses/course-form";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { updateCourseAction } from "@/lib/courses/actions";
import { getCourseForCurrentUser } from "@/lib/courses/queries";
import { courseToFormValues } from "@/lib/courses/validation";

type EditCoursePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCoursePage({ params }: EditCoursePageProps) {
  const { id } = await params;
  const course = await getCourseForCurrentUser(id);

  if (!course) {
    notFound();
  }

  const updateAction = updateCourseAction.bind(null, course.id);

  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <Link
            className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
            href={`/dashboard/courses/${course.id}`}
          >
            Cancel
          </Link>
        }
        description="Update course details while keeping the record scoped to your account."
        eyebrow={course.courseCode}
        title="Edit Course"
      />

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Course Details</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Changes apply only to this course and remain private to your account.
          </p>
        </CardHeader>
        <CardContent>
          <CourseForm
            action={updateAction}
            initialValues={courseToFormValues(course)}
            pendingLabel="Saving..."
            submitLabel="Save Changes"
          />
        </CardContent>
      </Card>
    </div>
  );
}
