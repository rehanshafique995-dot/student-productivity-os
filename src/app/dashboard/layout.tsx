import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getOrCreateStudentProfile } from "@/lib/auth/student-profile";

export default async function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  await getOrCreateStudentProfile();

  return <DashboardShell>{children}</DashboardShell>;
}
