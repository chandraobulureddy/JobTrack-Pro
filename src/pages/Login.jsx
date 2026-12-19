
import React, { useState } from 'react';
import {
  BriefcaseBusiness,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2
} from 'lucide-react';

import '../styles/auth.css';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordField, setShowPasswordField] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleContinue = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!showPasswordField) {
      setShowPasswordField(true);
      return;
    }

    if (password.length < 4) {
      setError('Password must contain at least 4 characters.');
      return;
    }

    if (typeof onLogin === 'function') {
      onLogin(email.trim());
    }
  };

  const handleGoogleLogin = () => {
    setMessage('Google sign-in is not connected yet.');
  };

  return (
    <main className="login-screen">

      {/* LEFT BRANDING PANEL */}
      <section className="login-hero">

        <div className="login-brand">
          <span className="login-brand-icon">
            <BriefcaseBusiness size={21} />
          </span>
          <span>
            JobTrack <strong>Pro</strong>
          </span>
        </div>

        <div className="login-hero-content">
          <span className="login-eyebrow">
            CAREER OPERATIONS, CLARIFIED
          </span>

          <h1>
            Turn the job hunt into a system you can trust.
          </h1>

          <p>
            One sharp workspace for every application,
            conversation, and next move.
          </p>
        </div>

        <div className="login-hero-footer">
          Private workspace · Built for focused progress
        </div>

      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="login-panel">

        <div className="login-card">

          <span className="login-welcome">
            WELCOME BACK
          </span>

          <h2>Resume your momentum.</h2>

          <p className="login-description">
            Sign in to your private job search workspace.
          </p>

          <div className="login-form-box">

            <h3>Continue to JobTrack Pro</h3>

            <button
              type="button"
              className="google-login-button"
              onClick={handleGoogleLogin}
            >
              <span className="google-g">G</span>
              Continue with Google
            </button>

            <div className="login-divider">
              <span />
              <small>OR</small>
              <span />
            </div>

            <form onSubmit={handleContinue}>

              <div className="login-label-row">
                <label
                  className="login-label"
                  htmlFor="login-email"
                >
                  Email address
                </label>
                <span className="last-used">LAST USED</span>
              </div>

              <div className="login-input-wrap">
                <Mail size={17} />

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {showPasswordField && (
                <>
                  <label
                    className="login-label password-label"
                    htmlFor="login-password"
                  >
                    Password
                  </label>

                  <div className="login-input-wrap">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoFocus
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword
                        ? <EyeOff size={17} />
                        : <Eye size={17} />
                      }
                    </button>
                  </div>
                </>
              )}

              {error && (
                <p className="login-error">{error}</p>
              )}

              {message && (
                <p className="login-message">{message}</p>
              )}

              <button
                type="submit"
                className="login-continue-button"
              >
                {showPasswordField ? 'Sign in' : 'Continue'}
                <ArrowRight size={17} />
              </button>

            </form>

          </div>

          <div className="login-bottom-note">
            <CheckCircle2 size={14} />
            <span>No email verification or OTP required</span>
          </div>

        </div>

      </section>

    </main>
  );
}

