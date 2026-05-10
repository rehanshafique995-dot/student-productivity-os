"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import type { GpaTrendPoint } from "@/lib/gpa/types";

type GpaTrendChartProps = {
  data: GpaTrendPoint[];
};

export function GpaTrendChart({ data }: GpaTrendChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <LineChart
          data={data}
          margin={{
            bottom: 8,
            left: 0,
            right: 16,
            top: 8
          }}
        >
          <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
          <XAxis
            dataKey="semester"
            stroke="var(--muted-foreground)"
            tickLine={false}
          />
          <YAxis
            allowDecimals
            domain={[0, 4]}
            stroke="var(--muted-foreground)"
            tickFormatter={(value) => Number(value).toFixed(1)}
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
              typeof value === "number" ? value.toFixed(2) : value
            }
          />
          <Legend />
          <Line
            activeDot={{ r: 6 }}
            dataKey="semesterGpa"
            dot={{ r: 4 }}
            name="Semester GPA"
            stroke="var(--primary)"
            strokeWidth={3}
            type="monotone"
          />
          <Line
            dataKey="cumulativeGpa"
            dot={{ r: 4 }}
            name="Cumulative GPA"
            stroke="var(--purple-accent)"
            strokeWidth={3}
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
