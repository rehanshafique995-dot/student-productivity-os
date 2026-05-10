import assert from "node:assert/strict";

import {
  buildGpaTrend,
  calculateCumulativeGpa,
  calculateSemesterGpa,
  formatGpa
} from "../src/lib/gpa/calculations.ts";
import { test } from "./test-harness.mjs";

test("calculateSemesterGpa uses weighted quality points", () => {
  const summary = calculateSemesterGpa([
    { creditHours: 3, gradePoints: 4 },
    { creditHours: 4, gradePoints: 3 },
    { creditHours: 1, gradePoints: 2 }
  ]);

  assert.equal(summary.totalCredits, 8);
  assert.equal(summary.totalQualityPoints, 26);
  assert.equal(summary.gpa, 3.25);
});

test("calculateSemesterGpa returns N/A-safe null when there are no credits", () => {
  assert.deepEqual(calculateSemesterGpa([]), {
    totalCredits: 0,
    totalQualityPoints: 0,
    gpa: null
  });
  assert.equal(formatGpa(null), "N/A");
});

test("calculateCumulativeGpa combines entries across semesters", () => {
  const summary = calculateCumulativeGpa([
    {
      entries: [
        { creditHours: 3, gradePoints: 4 },
        { creditHours: 3, gradePoints: 3 }
      ]
    },
    {
      entries: [{ creditHours: 4, gradePoints: 3.5 }]
    }
  ]);

  assert.equal(summary.totalCredits, 10);
  assert.equal(summary.totalQualityPoints, 35);
  assert.equal(summary.gpa, 3.5);
});

test("buildGpaTrend sorts records chronologically and calculates running GPA", () => {
  const trend = buildGpaTrend([
    {
      semester: "Spring 2026",
      semesterGpa: 3,
      totalCredits: 3,
      totalQualityPoints: 9,
      createdAt: "2026-04-01T00:00:00.000Z",
      entries: [{ creditHours: 3, gradePoints: 3 }]
    },
    {
      semester: "Fall 2025",
      semesterGpa: 4,
      totalCredits: 3,
      totalQualityPoints: 12,
      createdAt: "2025-09-01T00:00:00.000Z",
      entries: [{ creditHours: 3, gradePoints: 4 }]
    }
  ]);

  assert.deepEqual(
    trend.map((point) => ({
      semester: point.semester,
      semesterGpa: point.semesterGpa,
      cumulativeGpa: point.cumulativeGpa
    })),
    [
      { semester: "Fall 2025", semesterGpa: 4, cumulativeGpa: 4 },
      { semester: "Spring 2026", semesterGpa: 3, cumulativeGpa: 3.5 }
    ]
  );
});
