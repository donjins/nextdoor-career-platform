import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from '../components/Icons';
import { useApp } from '../context/AppContext';

export default function Register() {
  const { loginUser, updateCandidateProfile } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify and try again.');
      return;
    }

    setErrorMsg('');
    const cleanName = name.trim() || 'Aarav Menon';
    const cleanEmail = email.trim() || 'member@nextdoor.dev';

    updateCandidateProfile({
      name: cleanName,
      email: cleanEmail
    });
    loginUser({
      name: cleanName,
      email: cleanEmail,
      role: 'candidate'
    });
    navigate('/app/profile');
  };

  return (
    <div className="auth-split">
      <aside className="auth-aside">
        <Link to="/" className="brand-mark">
          <BrandMark />
          <span>NEXTDOOR</span>
        </Link>

        <div className="stack-md" style={{ maxWidth: '38ch' }}>
          <span className="eyebrow">Open Technical Access</span>
          <h1 className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 400, lineHeight: 1.15 }}>
            Choose the technical fields you want to prove—on your own terms.
          </h1>
          <p className="text-secondary">
            Create your account in under a minute, then complete your education, skills, projects,
            and preferred technical fields inside your profile.
          </p>
        </div>

        <div className="pill-row">
          <span className="tag tag-yellow">Frontend</span>
          <span className="tag tag-orange">Backend</span>
          <span className="tag tag-sage">Full Stack</span>
          <span className="tag tag-pink">Cloud &amp; DevOps</span>
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-card stack-lg">
          <div>
            <Link to="/" className="eyebrow">
              ← Back to Nextdoor
            </Link>
            <h2 className="page-title" style={{ marginTop: '0.6rem' }}>
              Create your account
            </h2>
            <p className="text-secondary" style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>
              Already registered?{' '}
              <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Sign in
              </Link>
              {' · '}
              Hiring for a team?{' '}
              <Link to="/recruiter/register" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Recruiter registration
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="stack-md">
            <div className="field">
              <label className="field-label" htmlFor="reg-name">
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                className="input"
                placeholder="e.g., Meera Krishnan"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="reg-email">
                Email address
              </label>
              <input
                id="reg-email"
                type="email"
                className="input"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="reg-password">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                className="input"
                placeholder="Minimum 6 characters"
                minLength={6}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="reg-confirm-password">
                Confirm password
              </label>
              <input
                id="reg-confirm-password"
                type="password"
                className="input"
                placeholder="Re-enter your password"
                minLength={6}
                required
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="tag tag-coral"
                style={{ padding: '0.55rem 0.75rem', borderRadius: 'var(--radius-xs)' }}
              >
                {errorMsg}
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Create Nextdoor Account
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
