import { notFound } from "next/navigation";

import { CourseDetailPanel } from "@/components/courses/course-detail-panel";
import { getCourseForCurrentUser } from "@/lib/courses/queries";

type CourseDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { id } = await params;
  const course = await getCourseForCurrentUser(id);

  if (!course) {
    notFound();
  }

  return <CourseDetailPanel course={course} />;
}
