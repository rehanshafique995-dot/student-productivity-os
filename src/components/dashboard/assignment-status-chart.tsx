"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip
} from "recharts";

type AssignmentStatusDatum = {
  label: string;
  value: number;
  color: string;
};

type AssignmentStatusChartProps = {
  data: AssignmentStatusDatum[];
};

export function AssignmentStatusChart({ data }: AssignmentStatusChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <PieChart>
          <Tooltip
            contentStyle={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: "14px",
              color: "var(--foreground)"
            }}
          />
          <Legend />
          <Pie
            cx="50%"
            cy="50%"
            data={data}
            dataKey="value"
            innerRadius={58}
            nameKey="label"
            outerRadius={96}
            paddingAngle={4}
          >
            {data.map((item) => (
              <Cell fill={item.color} key={item.label} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
