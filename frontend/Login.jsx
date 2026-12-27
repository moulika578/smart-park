
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => {
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      const user = await login(
        form.email.trim().toLowerCase(),
        form.password
      );

      showToast(
        'success',
        `Welcome Admin, ${user.name}!`,
        'Admin access granted'
      );

      navigate('/admin');

    } catch (err) {
      showToast(
        'error',
        'Login failed',
        err.message || 'Invalid email or password'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          <i className="fas fa-user-shield" />
        </div>

        <h2>Admin Login</h2>
        <p>Login to manage Smart Parking System</p>

        <form onSubmit={submit}>

          <div className="form-group">
            <label>
              <i className="fas fa-envelope" /> Admin Email
            </label>

            <input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="admin123@gmail.com"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <i className="fas fa-lock" /> Password
            </label>

            <input
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder="Enter admin password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={busy}
          >
            {busy ? 'Signing in...' : 'Admin Login'}
          </button>

        </form>

      </div>
    </div>
  );
}
