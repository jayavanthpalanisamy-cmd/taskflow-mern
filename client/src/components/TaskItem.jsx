const NEXT_STATUS = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : 'No due date';
}

export default function TaskItem({ task, onUpdate, onRemove }) {
  return (
    <li className={`card task status-${task.status}`}>
      <div>
        <h4>{task.title}</h4>
        {task.description && <p>{task.description}</p>}
        <small>
          {task.priority} priority · {formatDate(task.dueDate)}
        </small>
      </div>
      <div className="actions">
        <button onClick={() => onUpdate(task._id, { status: NEXT_STATUS[task.status] })}>
          {task.status}
        </button>
        <button className="danger" onClick={() => onRemove(task._id)}>
          Delete
        </button>
      </div>
    </li>
  );
}
