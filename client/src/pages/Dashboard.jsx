import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import useTasks from '../hooks/useTasks.js';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [statusFilter, setStatusFilter] = useState('');
  const filters = statusFilter ? { status: statusFilter } : {};
  const { tasks, stats, error, loading, createTask, updateTask, removeTask } = useTasks(filters);

  return (
    <div className="container">
      <header className="topbar">
        <h1>TaskFlow</h1>
        <div>
          <span>Hi, {user.name}</span>
          <button onClick={logout}>Log out</button>
        </div>
      </header>

      {stats && (
        <section className="stats">
          <div className="card">Total: {stats.total}</div>
          <div className="card">To do: {stats.todo}</div>
          <div className="card">In progress: {stats['in-progress']}</div>
          <div className="card">Done: {stats.done}</div>
          <div className="card">Overdue: {stats.overdue}</div>
        </section>
      )}

      <TaskForm onCreate={createTask} />

      <label className="filter">
        Filter:{' '}
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </label>

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="center">Loading tasks…</p>
      ) : (
        <TaskList tasks={tasks} onUpdate={updateTask} onRemove={removeTask} />
      )}
    </div>
  );
}
