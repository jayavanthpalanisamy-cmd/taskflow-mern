// Returns true when a task is not done and its due date is before today
function isOverdue(task, now = new Date()) {
  if (!task.dueDate || task.status === 'done') return false;
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  return new Date(task.dueDate) < startOfToday;
}

// Parses a yyyy-mm-dd string, returning null for invalid input
function parseDueDate(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

module.exports = { isOverdue, parseDueDate };
