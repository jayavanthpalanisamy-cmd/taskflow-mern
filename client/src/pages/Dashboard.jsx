import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import useTasks from '../hooks/useTasks.js';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [search, setSearch] = useState('');
  const [actionError, setActionError] = useState('');
  const [pendingTaskId, setPendingTaskId] = useState(null);
  const filters = {
    ...(statusFilter && { status: statusFilter }),
    ...(priorityFilter && { priority: priorityFilter }),
  };
  const { tasks, stats, error, loading, createTask, updateTask, removeTask } = useTasks(filters);
  const query = search.trim().toLowerCase();
  const visibleTasks = query
    ? tasks.filter((task) =>
        `${task.title} ${task.description || ''}`.toLowerCase().includes(query)
      )
    : tasks;
  const hasFilters = Boolean(statusFilter || priorityFilter || query);

  async function handleTaskAction(taskId, action) {
    setPendingTaskId(taskId);
    setActionError('');
    try {
      await action();
    } catch (err) {
      setActionError(err.response?.data?.message || 'The task could not be updated. Please try again.');
    } finally {
      setPendingTaskId(null);
    }
  }

  function handleRemove(taskId) {
    if (!window.confirm('Delete this task? This action cannot be undone.')) return;
    return handleTaskAction(taskId, () => removeTask(taskId));
  }

  function clearFilters() {
    setSearch('');
    setStatusFilter('');
    setPriorityFilter('');
  }

  return (
    <main className="container">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="TaskFlow home">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </Link>
        <div className="account">
          <span className="user-greeting">Hi, {user.name}</span>
          <button className="button button-quiet" onClick={logout}>Log out</button>
        </div>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Make today count.</h1>
          <p className="welcome-copy">A clear view of what matters, one task at a time.</p>
        </div>
        <span className="welcome-date">
          {new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}
        </span>
      </section>

      {stats && (
        <section className="stats" aria-label="Task summary">
          <div className="stat-card">
            <span className="stat-label">All tasks</span><strong>{stats.total}</strong>
            <span className="stat-note">in your workspace</span>
          </div>
          <div className="stat-card stat-todo">
            <span className="stat-label">To do</span><strong>{stats.todo}</strong>
            <span className="stat-note">ready when you are</span>
          </div>
          <div className="stat-card stat-progress">
            <span className="stat-label">In progress</span><strong>{stats['in-progress']}</strong>
            <span className="stat-note">currently underway</span>
          </div>
          <div className="stat-card stat-done">
            <span className="stat-label">Completed</span><strong>{stats.done}</strong>
            <span className="stat-note">nicely done</span>
          </div>
          <div className="stat-card stat-overdue">
            <span className="stat-label">Overdue</span><strong>{stats.overdue}</strong>
            <span className="stat-note">need your attention</span>
          </div>
        </section>
      )}

      <div className="workspace-grid">
        <aside>
          <TaskForm onCreate={createTask} />
        </aside>
        <section className="task-panel" aria-labelledby="tasks-heading">
          <div className="task-panel-heading">
            <div>
              <p className="eyebrow">STAY ON TRACK</p>
              <h2 id="tasks-heading">
                Your tasks <span className="task-count">{visibleTasks.length}</span>
              </h2>
            </div>
          </div>
          <div className="filters">
            <label className="search-field">
              <span className="sr-only">Search tasks</span>
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search your tasks"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label>
              <span className="sr-only">Filter by status</span>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="">All statuses</option>
                <option value="todo">To do</option>
                <option value="in-progress">In progress</option>
                <option value="done">Completed</option>
              </select>
            </label>
            <label>
              <span className="sr-only">Filter by priority</span>
              <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
                <option value="">All priorities</option>
                <option value="high">High priority</option>
                <option value="medium">Medium priority</option>
                <option value="low">Low priority</option>
              </select>
            </label>
          </div>
          {(error || actionError) && <p className="error" role="alert">{actionError || error}</p>}
          {loading ? (
            <p className="center loading-message" role="status">Loading your tasks…</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onUpdate={(id, data) => handleTaskAction(id, () => updateTask(id, data))}
              onRemove={handleRemove}
              isBusy={pendingTaskId !== null}
              emptyMessage={hasFilters ? 'No tasks match these filters.' : 'No tasks yet. Add one to get started.'}
            />
          )}
          {hasFilters && !loading && (
            <button className="clear-filters" type="button" onClick={clearFilters}>Clear filters</button>
          )}
        </section>
      </div>
    </main>
  );
}
