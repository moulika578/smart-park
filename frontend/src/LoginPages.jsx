import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./authContext.jsx";

export function LoginChooser() {
  return (
    <main className="auth-screen">
      <section className="auth-card chooser-card">
        <div className="auth-brand">PARKSMART</div>
        <h1>Welcome back</h1>
        <p className="auth-intro">Choose the account type you want to sign in with.</p>

        <div className="login-options">
          <Link className="login-option user-option" to="/login/user">
            <span className="option-mark">U</span>
            <span>
              <strong>User login</strong>
              <small>Book and manage your parking</small>
            </span>
            <span className="option-arrow">→</span>
          </Link>

          <Link className="login-option admin-option" to="/login/admin">
            <span className="option-mark">A</span>
            <span>
              <strong>Admin login</strong>
              <small>Manage parking and monitor activity</small>
            </span>
            <span className="option-arrow">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

function LoginForm({ role }) {
  const { login } = useAuth();
  const isAdmin = role === "admin";

  const [form, setForm] = useState({
    email: "", password: "", username: "", vehicleType: "car", mobile: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);

    const { email, password, username, vehicleType, mobile } = form;
    try {
      await login(role, isAdmin ? { email, password } : { username, vehicleType, mobile });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <main className={`auth-screen ${isAdmin ? "admin-screen" : ""}`}>
      <section className="auth-card login-card">
        <Link className="back-link" to="/login">← Back</Link>

        <div className={`auth-badge ${isAdmin ? "admin-badge" : ""}`}>
          {isAdmin ? "A" : "U"}
        </div>
        <h1>{isAdmin ? "Admin sign in" : "User sign in"}</h1>

        <form className="login-form" onSubmit={submit}>
          {isAdmin ? (
            <>
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" value={form.email} onChange={change} required />

              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={form.password} onChange={change} required />
            </>
          ) : (
            <>
              <label htmlFor="username">Username</label>
              <input id="username" name="username" value={form.username} onChange={change}
                pattern="[A-Za-z0-9._]{3,30}" title="3-30 letters, numbers, . or _" required />

              <label htmlFor="vehicleType">Vehicle type</label>
              <select id="vehicleType" name="vehicleType" value={form.vehicleType} onChange={change}>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="ev">EV</option>
                <option value="other">Other</option>
              </select>

              <label htmlFor="mobile">Mobile number</label>
              <input id="mobile" name="mobile" type="tel" value={form.mobile} onChange={change}
                pattern="[6-9][0-9]{9}" title="10 digit mobile number" maxLength={10} required />
            </>
          )}

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" disabled={busy}
            className={`sign-in-button ${isAdmin ? "admin-button" : ""}`}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="switch-login">
          <Link to={isAdmin ? "/login/user" : "/login/admin"}>
            {isAdmin ? "User login" : "Admin login"}
          </Link>
        </p>
      </section>
    </main>
  );
}

export function LoginPage({ role = "user" }) {
  return <LoginForm key={role} role={role} />;
}