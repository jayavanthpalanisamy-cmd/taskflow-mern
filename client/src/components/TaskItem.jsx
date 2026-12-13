const NEXT_STATUS = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };

function formatDate(value) {
  if (!value) return 'No due date';
  const [year, month, day] = String(value).slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return 'No due date';
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    .format(new Date(year, month - 1, day));
}

function isOverdue(task) {
  if (!task.dueDate || task.status === 'done') return false;
  const [year, month, day] = String(task.dueDate).slice(0, 10).split('-').map(Number);
  const due = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}

export default function TaskItem({ task, onUpdate, onRemove, isBusy }) {
  const nextStatus = NEXT_STATUS[task.status];
  const overdue = isOverdue(task);

  return (
    <li className={`task-card status-${task.status}${overdue ? ' overdue' : ''}`}>
      <span className={`task-status-mark status-mark-${task.status}`} aria-hidden="true" />
      <div className="task-content">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`status-badge badge-${task.status}`}>
            {task.status === 'in-progress'
              ? 'In progress'
              : task.status === 'done'
                ? 'Completed'
                : 'To do'}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority priority-${task.priority}`}>{task.priority} priority</span>
          <span className={overdue ? 'due-date due-overdue' : 'due-date'}>
            {overdue
              ? `Overdue · ${formatDate(task.dueDate)}`
              : task.dueDate
                ? `Due · ${formatDate(task.dueDate)}`
                : 'No due date'}
          </span>
        </div>
      </div>
      <div className="actions">
        <button
          className="button button-quiet"
          type="button"
          disabled={isBusy}
          aria-label={`Move ${task.title} to ${nextStatus}`}
          onClick={() => onUpdate(task._id, { status: nextStatus })}
        >
          Move to {nextStatus === 'in-progress' ? 'In progress' : nextStatus === 'done' ? 'Completed' : 'To do'}
        </button>
        <button
          className="button button-delete"
          type="button"
          disabled={isBusy}
          onClick={() => onRemove(task._id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
