import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? 'Cannot connect to the TaskFlow server. Make sure the API is running.'
            : 'Registration failed')
      );
    }
  }

  return (
    <form className="card auth-form" onSubmit={handleSubmit}>
      <div className="auth-brand">
        <span className="brand-mark" aria-hidden="true">T</span>
        <span>TaskFlow</span>
      </div>
      <p className="eyebrow">A FRESH START</p>
      <h2>Make room<br />for what matters.</h2>
      <p className="auth-copy">Create your account and get moving.</p>
      <input name="name" placeholder="Name" autoComplete="name" required value={form.name} onChange={handleChange} />
      <input
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
        value={form.email}
        onChange={handleChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Password (min 6 chars)"
        autoComplete="new-password"
        required
        value={form.password}
        onChange={handleChange}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Register</button>
      <p>
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
