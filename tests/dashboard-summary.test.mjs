import assert from "node:assert/strict";

import {
  getAssignmentStatusData,
  getPendingAssignments,
  getTodayDateKey,
  getUpcomingAssignments,
  hasDashboardData
} from "../src/lib/dashboard/summary.ts";
import { test } from "./test-harness.mjs";

const assignments = [
  {
    id: "late",
    status: "pending",
    dueDate: "2026-04-24T12:00:00.000Z"
  },
  {
    id: "soon",
    status: "pending",
    dueDate: "2026-04-26T12:00:00.000Z"
  },
  {
    id: "later",
    status: "in_progress",
    dueDate: "2026-04-29T12:00:00.000Z"
  },
  {
    id: "done",
    status: "completed",
    dueDate: "2026-04-27T12:00:00.000Z"
  }
];

test("getPendingAssignments excludes completed assignments", () => {
  assert.deepEqual(
    getPendingAssignments(assignments).map((assignment) => assignment.id),
    ["late", "soon", "later"]
  );
});

test("getUpcomingAssignments excludes overdue and completed work, then sorts by due date", () => {
  const upcoming = getUpcomingAssignments(
    assignments,
    new Date("2026-04-25T12:00:00.000Z").getTime()
  );

  assert.deepEqual(
    upcoming.map((assignment) => assignment.id),
    ["soon", "later"]
  );
});

test("getAssignmentStatusData returns non-empty status slices", () => {
  assert.deepEqual(
    getAssignmentStatusData(assignments).map((item) => ({
      label: item.label,
      value: item.value
    })),
    [
      { label: "Pending", value: 2 },
      { label: "In Progress", value: 1 },
      { label: "Completed", value: 1 }
    ]
  );
});

test("getTodayDateKey maps JavaScript Sunday-first days to Monday-first week days", () => {
  const days = [
    { dateKey: "2026-04-20" },
    { dateKey: "2026-04-21" },
    { dateKey: "2026-04-22" },
    { dateKey: "2026-04-23" },
    { dateKey: "2026-04-24" },
    { dateKey: "2026-04-25" },
    { dateKey: "2026-04-26" }
  ];

  assert.equal(getTodayDateKey(days, new Date(2026, 3, 20)), "2026-04-20");
  assert.equal(getTodayDateKey(days, new Date(2026, 3, 26)), "2026-04-26");
});

test("hasDashboardData detects a truly empty dashboard", () => {
  assert.equal(
    hasDashboardData({
      courses: [],
      assignments: [],
      deadlines: [],
      studySessions: [],
      gpaRecords: [],
      weeklyItems: []
    }),
    false
  );
  assert.equal(
    hasDashboardData({
      courses: [],
      assignments: [{ id: "assignment-1" }],
      deadlines: [],
      studySessions: [],
      gpaRecords: [],
      weeklyItems: []
    }),
    true
  );
});
