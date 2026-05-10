"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import type { StudyCourseSummary } from "@/lib/study-sessions/types";

type StudyTimeByCourseChartProps = {
  data: StudyCourseSummary[];
};

export function StudyTimeByCourseChart({ data }: StudyTimeByCourseChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ bottom: 8, left: 8, right: 18, top: 8 }}
        >
          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            stroke="var(--muted-foreground)"
            tickFormatter={(value) => `${value}h`}
            tickLine={false}
            type="number"
          />
          <YAxis
            dataKey="courseCode"
            stroke="var(--muted-foreground)"
            tickFormatter={(_value, index) =>
              data[index]?.courseCode ?? data[index]?.courseName ?? "Other"
            }
            tickLine={false}
            type="category"
            width={86}
          />
          <Tooltip
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "14px",
              color: "var(--foreground)"
            }}
            formatter={(value) =>
              typeof value === "number" ? `${value.toFixed(2)}h` : value
            }
            labelFormatter={(_label, payload) =>
              payload[0]?.payload?.courseName ?? "Course"
            }
          />
          <Bar dataKey="hours" name="Study Hours" radius={[0, 10, 10, 0]}>
            {data.map((course) => (
              <Cell fill={course.color} key={course.courseId ?? "unassigned"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
