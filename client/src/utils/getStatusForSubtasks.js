export function getStatusForSubtasks(subtasks, currentStatus) {
  if (subtasks.length === 0) return currentStatus;

  const completed = subtasks.filter((step) => step.done).length;
  if (completed === subtasks.length) return "done";
  if (completed > 0) return "in-progress";
  return currentStatus === "done" ? "todo" : currentStatus;
}
