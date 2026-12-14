import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.request
            ? 'Cannot connect to the TaskFlow server. Make sure the API is running.'
            : 'Login failed')
      );
    }
  }

  return (
    <form className="card auth-form" onSubmit={handleSubmit}>
      <div className="auth-brand">
        <span className="brand-mark" aria-hidden="true">T</span>
        <span>TaskFlow</span>
      </div>
      <p className="eyebrow">WELCOME BACK</p>
      <h2>Pick up where<br />you left off.</h2>
      <p className="auth-copy">A little progress, every day.</p>
      <input
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit">Log in</button>
      <p>
        No account? <Link to="/register">Register</Link>
      </p>
    </form>
  );
}
