
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api/apiClient.js';

const FEATURES = [
  {
    icon: 'fa-map-location-dot',
    title: 'Live Slot Map',
    desc: 'See every bay update in real time — available, reserved or occupied.'
  },
  {
    icon: 'fa-bolt',
    title: 'Instant Booking',
    desc: 'Reserve any free bay in seconds and get an automatic 15-minute grace window.'
  },
  {
    icon: 'fa-indian-rupee-sign',
    title: 'Smart Billing',
    desc: 'Fees are calculated automatically from real check-in and check-out times.'
  },
  {
    icon: 'fa-charging-station',
    title: 'EV + Accessible',
    desc: 'Dedicated EV-charging and wheelchair-accessible bays with custom rates.'
  },
  {
    icon: 'fa-shield-halved',
    title: 'Secure Accounts',
    desc: 'JWT authentication with hashed passwords and role-based admin access.'
  },
  {
    icon: 'fa-chart-column',
    title: 'Admin Analytics',
    desc: 'Occupancy stats, 7-day revenue charts and a full booking monitor.'
  }
];

const STEPS = [
  {
    n: 1,
    icon: 'fa-user-plus',
    title: 'Create Account',
    desc: 'Sign up in under a minute or use your existing login.'
  },
  {
    n: 2,
    icon: 'fa-square-parking',
    title: 'Pick a Free Bay',
    desc: 'Open the live map and tap any green bay to reserve it.'
  },
  {
    n: 3,
    icon: 'fa-car',
    title: 'Park & Go',
    desc: 'Check in on arrival, check out when leaving — fee computed automatically.'
  }
];

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);

  // Fetch public parking availability
  useEffect(() => {
    let active = true;

    api('/parking/slots', { auth: false })
      .then((data) => {
        if (active) {
          setSummary(data.summary);
        }
      })
      .catch((error) => {
        console.error('Parking availability error:', error.message);
      });

    return () => {
      active = false;
    };
  }, []);

  // Role-based navigation
  const go = () => {
    if (!user) {
      navigate('/register');
    } else if (user.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  // Dashboard link based on role
  const dashboardPath =
    user?.role === 'admin' ? '/admin' : '/dashboard';

  return (
    <div className="landing">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-blob blob-1" />
        <div className="hero-blob blob-2" />

        <i className="fas fa-car hero-float f1" />
        <i className="fas fa-square-parking hero-float f2" />
        <i className="fas fa-charging-station hero-float f3" />
        <i className="fas fa-motorcycle hero-float f4" />

        <div className="hero-content">

          <span className="hero-badge">
            <span className="pulse-dot" />
            Live availability updating every few seconds
          </span>

          <h1>
            Never circle the block again.
            <span className="grad-text"> Park Smart.</span>
          </h1>

          <p className="hero-sub">
            ParkSmart shows you every free parking bay in real time,
            lets you reserve one instantly, and bills you fairly —
            by the hour, automatically.
          </p>

          <div className="hero-cta">

            <button
              className="btn btn-primary"
              onClick={go}
            >
              <i className="fas fa-square-parking" />
              {user ? 'Open Dashboard' : 'Get Started Free'}
            </button>

            {!user && (
              <button
                className="btn btn-outline"
                onClick={() => navigate('/login')}
              >
                <i className="fas fa-right-to-bracket" />
                Admin Login
              </button>
            )}

          </div>

          {/* PARKING AVAILABILITY */}
          {summary && (
            <div className="hero-stats">

              <div>
                <strong>{summary.total ?? 0}</strong>
                <span>Total Bays</span>
              </div>

              <div>
                <strong className="c-green">
                  {summary.available ?? 0}
                </strong>
                <span>Available Now</span>
              </div>

              <div>
                <strong className="c-red">
                  {summary.occupied ?? 0}
                </strong>
                <span>Occupied</span>
              </div>

              <div>
                <strong className="c-amber">
                  {summary.reserved ?? 0}
                </strong>
                <span>Reserved</span>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="landing-section">

        <h2 className="section-title">
          Everything a modern lot needs
        </h2>

        <p className="section-sub">
          Built on React + Express with a clean, separated codebase.
        </p>

        <div className="feature-grid">

          {FEATURES.map((feature) => (
            <div
              className="feature-card"
              key={feature.title}
            >
              <i className={`fas ${feature.icon}`} />

              <h3>{feature.title}</h3>

              <p>{feature.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="landing-section alt">

        <h2 className="section-title">
          How it works
        </h2>

        <div className="steps">

          {STEPS.map((step) => (
            <div
              className="step-card"
              key={step.n}
            >
              <span className="step-num">
                {step.n}
              </span>

              <i className={`fas ${step.icon}`} />

              <h3>{step.title}</h3>

              <p>{step.desc}</p>
            </div>
          ))}

        </div>

        <div className="center-cta">

          <Link
            to={user ? dashboardPath : '/register'}
            className="btn btn-primary"
          >
            <i className="fas fa-rocket" />
            {user ? 'Open Dashboard' : 'Try ParkSmart Now'}
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="landing-footer">

        <span className="nav-logo footer-logo">

          <span className="logo-icon">
            <i className="fas fa-square-parking" />
          </span>

          Park
          <span className="logo-accent">
            Smart
          </span>

        </span>

        <p>
          Smart Parking System — React · Express · Node · MongoDB
        </p>

        <p className="footer-creds">
          Admin Login: <code>admin123@gmail.com</code>
        </p>

      </footer>

    </div>
  );
}
