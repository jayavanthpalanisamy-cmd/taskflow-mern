import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onUpdate, onRemove }) {
  if (tasks.length === 0) {
    return <p className="center">No tasks yet. Add one to get started.</p>;
  }
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onUpdate={onUpdate} onRemove={onRemove} />
      ))}
    </ul>
  );
}
