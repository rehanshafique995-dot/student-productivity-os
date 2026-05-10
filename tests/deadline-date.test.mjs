import assert from "node:assert/strict";

import {
  getDateKey,
  isDeadlineOverdue,
  isUpcomingDeadline
} from "../src/lib/deadlines/date.ts";
import { test } from "./test-harness.mjs";

function createDeadline(overrides = {}) {
  return {
    id: "deadline-1",
    userId: "user-1",
    title: "Quiz",
    description: null,
    dueDate: "2026-04-27T12:00:00.000Z",
    type: "quiz",
    source: "manual",
    isCompleted: false,
    course: null,
    assignmentId: null,
    ...overrides
  };
}

test("getDateKey uses the local calendar day", () => {
  const date = new Date(2026, 3, 25, 23, 30, 0);

  assert.equal(getDateKey(date), "2026-04-25");
});

test("isDeadlineOverdue ignores completed deadlines", () => {
  const originalNow = Date.now;
  Date.now = () => new Date("2026-04-25T12:00:00.000Z").getTime();

  try {
    assert.equal(
      isDeadlineOverdue(
        createDeadline({
          dueDate: "2026-04-24T12:00:00.000Z",
          isCompleted: true
        })
      ),
      false
    );
  } finally {
    Date.now = originalNow;
  }
});

test("isUpcomingDeadline includes incomplete deadlines due within seven days", () => {
  const originalNow = Date.now;
  Date.now = () => new Date("2026-04-25T12:00:00.000Z").getTime();

  try {
    assert.equal(
      isUpcomingDeadline(
        createDeadline({
          dueDate: "2026-04-28T12:00:00.000Z"
        })
      ),
      true
    );
    assert.equal(
      isUpcomingDeadline(
        createDeadline({
          dueDate: "2026-05-04T12:00:00.000Z"
        })
      ),
      false
    );
    assert.equal(
      isUpcomingDeadline(
        createDeadline({
          dueDate: "2026-04-24T12:00:00.000Z"
        })
      ),
      false
    );
  } finally {
    Date.now = originalNow;
  }
});
