export function isAssignmentOverdue(dueDate: string, status: string) {
  if (status === "completed") {
    return false;
  }

  return new Date(dueDate).getTime() < Date.now();
}

export function formatDueDate(dueDate: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(dueDate));
}
