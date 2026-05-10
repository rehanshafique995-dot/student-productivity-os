"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import type { StudyDaySummary } from "@/lib/study-sessions/types";

type StudyHoursByDayChartProps = {
  data: StudyDaySummary[];
};

export function StudyHoursByDayChart({ data }: StudyHoursByDayChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart data={data} margin={{ bottom: 8, left: 0, right: 16, top: 8 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            dataKey="dayLabel"
            stroke="var(--muted-foreground)"
            tickLine={false}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            tickFormatter={(value) => `${value}h`}
            tickLine={false}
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
          />
          <Bar
            dataKey="hours"
            fill="var(--primary)"
            name="Study Hours"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
