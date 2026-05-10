import Link from "next/link";

import { Button } from "@/components/ui/button";
import { DashboardSelect } from "@/components/ui/dashboard-select";
import type { Course } from "@/lib/courses/types";
import type { NoteFilters } from "@/lib/notes/types";

type NoteFilterBarProps = {
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
  filters: NoteFilters;
};

export function NoteFilterBar({ courses, filters }: NoteFilterBarProps) {
  return (
    <form
      className="grid gap-3 rounded-[18px] border border-border bg-card p-4 shadow-[0_20px_46px_-38px_rgba(17,32,51,0.34)] md:grid-cols-[minmax(0,1fr)_0.8fr_auto_auto]"
      method="get"
    >
      <label className="space-y-2">
        <span className="block text-sm font-semibold text-foreground">Search</span>
        <input
          className="h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/45 focus:ring-2 focus:ring-ring/18"
          defaultValue={filters.query ?? ""}
          name="q"
          placeholder="Search title or content"
          type="search"
        />
      </label>

      <label className="space-y-2">
        <span className="block text-sm font-semibold text-foreground">Course</span>
        <DashboardSelect
          name="courseId"
          options={[
            { value: "", label: "All courses" },
            ...courses.map((course) => ({
              value: course.id,
              label: `${course.courseCode} - ${course.courseName}`
            }))
          ]}
          value={filters.courseId ?? ""}
        />
      </label>

      <div className="flex items-end">
        <Button className="w-full" type="submit">
          Apply
        </Button>
      </div>
      <div className="flex items-end">
        <Link
          className="inline-flex h-11 w-full items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
          href="/dashboard/notes"
        >
          Reset
        </Link>
      </div>
    </form>
  );
}
