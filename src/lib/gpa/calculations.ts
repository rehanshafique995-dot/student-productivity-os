import type { GpaRecord, GpaTrendPoint } from "@/lib/gpa/types";

export type GpaCalculationEntry = {
  creditHours: number;
  gradePoints: number;
};

export type GpaCalculationSummary = {
  totalCredits: number;
  totalQualityPoints: number;
  gpa: number | null;
};

export function calculateSemesterGpa(
  entries: GpaCalculationEntry[]
): GpaCalculationSummary {
  const totalCredits = entries.reduce(
    (sum, entry) => sum + entry.creditHours,
    0
  );
  const totalQualityPoints = entries.reduce(
    (sum, entry) => sum + entry.creditHours * entry.gradePoints,
    0
  );

  return {
    totalCredits,
    totalQualityPoints,
    gpa: totalCredits > 0 ? roundGpa(totalQualityPoints / totalCredits) : null
  };
}

export function calculateCumulativeGpa(
  records: Pick<GpaRecord, "entries">[]
): GpaCalculationSummary {
  return calculateSemesterGpa(records.flatMap((record) => record.entries));
}

export function buildGpaTrend(records: GpaRecord[]): GpaTrendPoint[] {
  let runningCredits = 0;
  let runningQualityPoints = 0;

  return [...records]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((record) => {
      runningCredits += record.totalCredits;
      runningQualityPoints += record.totalQualityPoints;

      return {
        semester: record.semester,
        semesterGpa: record.semesterGpa,
        cumulativeGpa:
          runningCredits > 0
            ? roundGpa(runningQualityPoints / runningCredits)
            : null,
        totalCredits: record.totalCredits
      };
    });
}

export function roundGpa(value: number) {
  return Math.round(value * 1000) / 1000;
}

export function formatGpa(value: number | null) {
  return value === null ? "N/A" : value.toFixed(2);
}
