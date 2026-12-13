import { useState } from 'react';

const EMPTY = { title: '', description: '', priority: 'medium', dueDate: '' };

function getEarliestDueDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    setSubmitting(true);
    try {
      await onCreate({ ...form, title: form.title.trim(), dueDate: form.dueDate || undefined });
      setForm(EMPTY);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create task');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="card task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-icon" aria-hidden="true">+</span>
        <div>
          <p className="eyebrow">GET STARTED</p>
          <h2>New task</h2>
        </div>
      </div>
      <label className="field-label" htmlFor="task-title">Task name</label>
      <input
        id="task-title"
        name="title"
        placeholder="e.g. Plan the weekly sprint"
        value={form.title}
        onChange={handleChange}
        required
      />
      <label className="field-label" htmlFor="task-description">
        Details <span>(optional)</span>
      </label>
      <textarea
        id="task-description"
        name="description"
        placeholder="Add a few details to help you get started"
        value={form.description}
        onChange={handleChange}
      />
      <div className="form-fields">
        <label className="field-label">
          Priority
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="field-label">
          Due date
          <input
            type="date"
            name="dueDate"
            min={getEarliestDueDate()}
            value={form.dueDate}
            onChange={handleChange}
          />
          <span className="date-hint">Choose a date from tomorrow onward.</span>
        </label>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="button button-primary submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Adding task…' : 'Add task'}
      </button>
    </form>
  );
}
