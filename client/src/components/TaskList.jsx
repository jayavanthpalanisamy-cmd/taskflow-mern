import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onUpdate, onRemove, isBusy, emptyMessage }) {
  if (tasks.length === 0) {
    return <div className="empty-state"><span className="empty-icon" aria-hidden="true">✓</span><p>{emptyMessage}</p></div>;
  }
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onUpdate={onUpdate} onRemove={onRemove} isBusy={isBusy} />
      ))}
    </ul>
  );
}
