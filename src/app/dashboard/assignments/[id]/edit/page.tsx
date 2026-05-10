import Link from "next/link";
import { notFound } from "next/navigation";

import { AssignmentForm } from "@/components/assignments/assignment-form";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { updateAssignmentAction } from "@/lib/assignments/actions";
import { getAssignmentForCurrentUser } from "@/lib/assignments/queries";
import { assignmentToFormValues } from "@/lib/assignments/validation";
import { getCoursesForCurrentUser } from "@/lib/courses/queries";

type EditAssignmentPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditAssignmentPage({
  params
}: EditAssignmentPageProps) {
  const { id } = await params;
  const assignment = await getAssignmentForCurrentUser(id);

  if (!assignment) {
    notFound();
  }

  const courses = await getCoursesForCurrentUser();
  const updateAction = updateAssignmentAction.bind(null, assignment.id);

  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <Link
            className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
            href="/dashboard/assignments"
          >
            Cancel
          </Link>
        }
        description="Update assignment details, due date, priority, and status."
        eyebrow="Assignment"
        title="Edit Assignment"
      />

      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Assignment Details</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">
            Course links are optional and limited to courses in your account.
          </p>
        </CardHeader>
        <CardContent>
          <AssignmentForm
            action={updateAction}
            courses={courses}
            initialValues={assignmentToFormValues(assignment)}
            pendingLabel="Saving..."
            submitLabel="Save Changes"
          />
        </CardContent>
      </Card>
    </div>
  );
}
