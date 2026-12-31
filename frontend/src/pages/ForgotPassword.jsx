import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../components/Icons';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="auth-split">
      <aside className="auth-aside">
        <Link to="/" className="brand-mark">
          <BrandMark />
          <span>NEXTDOOR</span>
        </Link>
        <div className="stack-sm" style={{ maxWidth: '34ch' }}>
          <span className="eyebrow">Account Recovery</span>
          <h1 className="font-serif" style={{ fontSize: '2rem', fontWeight: 400, lineHeight: 1.2 }}>
            Reset access without losing your progress.
          </h1>
          <p className="text-secondary">
            Your assessments, notes, and application history remain safely preserved.
          </p>
        </div>
        <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
          NEXTDOOR Support
        </span>
      </aside>

      <main className="auth-main">
        <div className="auth-card stack-lg">
          <div>
            <Link to="/login" className="eyebrow">
              ← Back to Sign in
            </Link>
            <h2 className="page-title" style={{ marginTop: '0.6rem' }}>
              Reset password
            </h2>
          </div>

          {submitted ? (
            <div className="surface-paper stack-sm">
              <span className="tag tag-sage" style={{ alignSelf: 'flex-start' }}>
                Instructions Ready
              </span>
              <p>
                If an account exists for <strong>{email}</strong>, a password reset link has been
                dispatched.
              </p>
              <Link to="/login" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Return to Sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="stack-md">
              <p className="text-secondary" style={{ fontSize: '0.9rem' }}>
                Enter the email address connected to your Nextdoor account and we will send a
                recovery link.
              </p>
              <div className="field">
                <label className="field-label" htmlFor="fp-email">
                  Email address
                </label>
                <input
                  id="fp-email"
                  type="email"
                  className="input"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                Send reset link
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
