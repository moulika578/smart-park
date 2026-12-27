
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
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

    if (form.password.length < 6) {
      showToast('error', 'Invalid password', 'Password must contain at least 6 characters');
      return;
    }

    if (form.password !== form.confirm) {
      showToast('error', 'Password mismatch', 'The two passwords do not match');
      return;
    }

    setBusy(true);

    try {
      const user = await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password
      });

      showToast(
        'success',
        'Account created!',
        `Welcome to ParkSmart, ${user.name}`
      );

      navigate('/dashboard');

    } catch (err) {
      showToast('error', 'Registration failed', err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          <i className="fas fa-user-plus" />
        </div>

        <h2>Create Account</h2>
        <p>Start parking smarter in a minute</p>

        <form onSubmit={submit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={set('name')}
              placeholder="Enter your full name"
              required
              minLength={2}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder="Minimum 6 characters"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={form.confirm}
              onChange={set('confirm')}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={busy}
          >
            {busy ? 'Creating Account...' : 'Sign Up'}
          </button>

        </form>

        <p className="auth-alt">
          Already registered? <Link to="/login">Login instead</Link>
        </p>

      </div>
    </div>
  );
}
