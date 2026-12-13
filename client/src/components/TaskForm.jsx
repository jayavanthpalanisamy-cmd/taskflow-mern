import { useState } from 'react';

const EMPTY = { title: '', description: '', priority: 'medium', dueDate: '' };

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    try {
      await onCreate({ ...form, dueDate: form.dueDate || undefined });
      setForm(EMPTY);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create task');
    }
  }

  return (
    <form className="card task-form" onSubmit={handleSubmit}>
      <h3>New task</h3>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <textarea
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
      />
      <div className="row">
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
      </div>
      {error && <p className="error">{error}</p>}
      <button type="submit">Add task</button>
    </form>
  );
}
