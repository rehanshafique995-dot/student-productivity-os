import Link from "next/link";

import {
  getPriorityLabel,
  getStatusLabel
} from "@/components/assignments/assignment-badges";
import { Button } from "@/components/ui/button";
import { DashboardSelect, type DashboardSelectOption } from "@/components/ui/dashboard-select";
import type { AssignmentFilters } from "@/lib/assignments/types";
import {
  assignmentPriorities,
  assignmentStatuses
} from "@/lib/assignments/types";
import type { Course } from "@/lib/courses/types";

type AssignmentFilterBarProps = {
  courses: Pick<Course, "id" | "courseName" | "courseCode">[];
  filters: AssignmentFilters;
};

export function AssignmentFilterBar({
  courses,
  filters
}: AssignmentFilterBarProps) {
  return (
    <form
      className="grid gap-3 rounded-[18px] border border-border bg-card p-4 shadow-[0_20px_46px_-38px_rgba(17,32,51,0.34)] md:grid-cols-[1fr_0.8fr_0.8fr_auto_auto]"
      method="get"
    >
      <FilterSelect
        defaultValue={filters.courseId ?? ""}
        label="Course"
        name="courseId"
        options={[
          { value: "", label: "All courses" },
          ...courses.map((course) => ({
            value: course.id,
            label: `${course.courseCode} - ${course.courseName}`
          }))
        ]}
      />

      <FilterSelect
        defaultValue={filters.status ?? ""}
        label="Status"
        name="status"
        options={[
          { value: "", label: "All statuses" },
          ...assignmentStatuses.map((status) => ({
            value: status,
            label: getStatusLabel(status)
          }))
        ]}
      />

      <FilterSelect
        defaultValue={filters.priority ?? ""}
        label="Priority"
        name="priority"
        options={[
          { value: "", label: "All priorities" },
          ...assignmentPriorities.map((priority) => ({
            value: priority,
            label: getPriorityLabel(priority)
          }))
        ]}
      />

      <div className="flex items-end">
        <Button className="w-full" type="submit">
          Apply
        </Button>
      </div>
      <div className="flex items-end">
        <Link
          className="inline-flex h-11 w-full items-center justify-center rounded-[12px] border border-border bg-background px-4 text-sm font-semibold text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent/60"
          href="/dashboard/assignments"
        >
          Reset
        </Link>
      </div>
    </form>
  );
}

function FilterSelect({
  defaultValue,
  label,
  name,
  options
}: {
  defaultValue: string;
  label: string;
  name: string;
  options: DashboardSelectOption[];
}) {
  return (
    <label className="space-y-2">
      <span className="block text-sm font-semibold text-foreground">{label}</span>
      <DashboardSelect
        name={name}
        options={options}
        value={defaultValue}
      />
    </label>
  );
}
