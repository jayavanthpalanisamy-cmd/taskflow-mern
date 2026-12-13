// Returns true when a task is not done and its due date is before today
function isOverdue(task, now = new Date()) {
  if (!task.dueDate || task.status === 'done') return false;
  const dueDate = new Date(task.dueDate);
  const dueDay = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate()
  );
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return dueDay < today;
}

// Parses a yyyy-mm-dd string, returning null for invalid input
function parseDueDate(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function isFutureDueDate(value, now = new Date()) {
  const dueDate = parseDueDate(value);
  if (!dueDate) return false;

  const dueDay = Date.UTC(
    dueDate.getUTCFullYear(),
    dueDate.getUTCMonth(),
    dueDate.getUTCDate()
  );
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return dueDay > today;
}

module.exports = { isOverdue, isFutureDueDate, parseDueDate };
