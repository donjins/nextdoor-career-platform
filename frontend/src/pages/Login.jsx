import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from '../components/Icons';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { loginUser, recruitersDirectory } = useApp();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('candidate');
  const [email, setEmail] = useState('aarav.menon@example.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (role === 'candidate') {
      setEmail('aarav.menon@example.com');
    } else if (role === 'recruiter') {
      setEmail('meera.nair@linearitystudio.example');
    } else {
      setEmail('admin@nextdoor.dev');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedRole === 'admin') {
      loginUser({ email, role: 'admin', name: 'Platform Admin' });
      navigate('/admin');
      return;
    }

    if (selectedRole === 'recruiter') {
      const matched = recruitersDirectory.find(
        (r) => r.email.toLowerCase() === email.trim().toLowerCase()
      );
      loginUser({
        email,
        role: 'recruiter',
        recruiterId: matched?.id || 'rec-01'
      });
      navigate('/recruiter');
      return;
    }

    loginUser({ email, role: 'candidate' });
    navigate('/app/dashboard');
  };

  const enterQuickRole = (role, recruiterId = 'rec-01') => {
    if (role === 'recruiter') {
      const rec = recruitersDirectory.find((r) => r.id === recruiterId);
      loginUser({
        email: rec?.email || 'meera.nair@linearitystudio.example',
        role: 'recruiter',
        recruiterId
      });
      navigate('/recruiter');
    } else if (role === 'admin') {
      loginUser({ email: 'admin@nextdoor.dev', role: 'admin', name: 'Platform Admin' });
      navigate('/admin');
    } else {
      loginUser({ email: 'aarav.menon@example.com', role: 'candidate' });
      navigate('/app/dashboard');
    }
  };

  return (
    <div className="auth-split">
      <aside className="auth-aside">
        <Link to="/" className="brand-mark">
          <BrandMark />
          <span>NEXTDOOR</span>
        </Link>

        <div className="stack-md" style={{ maxWidth: '38ch' }}>
          <span className="eyebrow">Unified Career &amp; Hiring Platform</span>
          <h1 className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 400, lineHeight: 1.15 }}>
            One calm workspace connecting verified skills with thoughtful hiring teams.
          </h1>
          <p className="text-secondary">
            Sign in with your Candidate, Recruiter, or Administrator credentials to open your
            role-authorized workspace.
          </p>
        </div>

        <div className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
          NEXTDOOR · Candidate · Recruiter · Admin
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-card stack-lg">
          <div>
            <Link to="/" className="eyebrow">
              ← Back to Nextdoor
            </Link>
            <h2 className="page-title" style={{ marginTop: '0.6rem' }}>
              Sign in
            </h2>
            <p className="text-secondary" style={{ marginTop: '0.35rem', fontSize: '0.9rem' }}>
              New candidate?{' '}
              <Link to="/register" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Create candidate account
              </Link>
              {' · '}
              Hiring?{' '}
              <Link to="/recruiter/register" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Register as recruiter
              </Link>
            </p>
          </div>

          <div className="pill-row" role="tablist" aria-label="Account sign-in role">
            {[
              { id: 'candidate', label: 'Candidate' },
              { id: 'recruiter', label: 'Recruiter' },
              { id: 'admin', label: 'Administrator' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedRole === item.id}
                className={`filter-pill ${selectedRole === item.id ? 'active' : ''}`}
                onClick={() => handleRoleSelect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="stack-md">
            <div className="field">
              <label className="field-label" htmlFor="login-email">
                {selectedRole === 'recruiter' ? 'Work email address' : 'Email address'}
              </label>
              <input
                id="login-email"
                type="email"
                className="input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field">
              <div className="flex-between">
                <label className="field-label" htmlFor="login-password">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-muted"
                  style={{ fontSize: '0.8rem', textDecoration: 'underline' }}
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                className="input"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Sign in as{' '}
              {selectedRole === 'admin'
                ? 'Administrator'
                : selectedRole === 'recruiter'
                  ? 'Recruiter'
                  : 'Candidate'}
            </button>
          </form>

          <div className="surface-ruled stack-sm">
            <span className="eyebrow">Authenticated Preview Sessions</span>
            <div className="flex-center" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => enterQuickRole('candidate')}
              >
                Candidate (Aarav)
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => enterQuickRole('recruiter', 'rec-01')}
              >
                Verified Recruiter
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => enterQuickRole('recruiter', 'rec-02')}
              >
                Pending Recruiter
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => enterQuickRole('admin')}
              >
                Administrator
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
