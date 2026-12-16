export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "No deadline";

export const formatFullDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "No deadline";

export const toInputDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");

export const isOverdue = (task) =>
  task.deadline && task.status !== "done" && new Date(task.deadline) < new Date();