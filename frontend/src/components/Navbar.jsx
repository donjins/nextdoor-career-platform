import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandMark, BellIcon, MenuIcon } from './Icons';
import { useApp } from '../context/AppContext';

export function PublicNavbar() {
  const { isAuthenticated, userRole } = useApp();

  const workspacePath =
    userRole === 'recruiter'
      ? '/recruiter'
      : userRole === 'admin'
        ? '/admin'
        : '/app/dashboard';

  return (
    <header className="public-nav">
      <div className="container public-nav-inner">
        <Link to="/" className="brand-mark">
          <BrandMark />
          <span>NEXTDOOR</span>
        </Link>

        <nav className="public-nav-links" aria-label="Public navigation">
          <NavLink to="/" end>
            Overview
          </NavLink>
          <NavLink to="/about">About Nextdoor</NavLink>
          <NavLink to="/app/discover">Opportunities</NavLink>
          <NavLink to="/recruiter/register">For Recruiters</NavLink>
        </nav>

        <div className="public-nav-actions">
          <Link to="/login" className="btn btn-ghost btn-sm">
            Sign in
          </Link>
          {isAuthenticated ? (
            <Link to={workspacePath} className="btn btn-primary btn-sm">
              Open Workspace
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary btn-sm">
              Join Nextdoor
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function WorkspaceTopbar({ title, onMenuToggle, mode = 'candidate', isAdmin = false }) {
  const resolvedMode = isAdmin ? 'admin' : mode;
  const { notifications, candidate, activeRecruiter, logoutUser } = useApp();
  const navigate = useNavigate();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSignOut = () => {
    logoutUser();
    navigate('/login');
  };

  const verificationTagClass =
    activeRecruiter?.verificationStatus === 'Verified'
      ? 'tag-sage'
      : activeRecruiter?.verificationStatus === 'Rejected'
        ? 'tag-coral'
        : 'tag-yellow';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
        >
          <MenuIcon />
        </button>
        <div>
          <span className="eyebrow">
            {resolvedMode === 'admin'
              ? 'Admin Console'
              : resolvedMode === 'recruiter'
                ? `Recruiter · ${activeRecruiter?.company?.name || 'Company'}`
                : candidate.preferredFields?.[0] || 'Candidate Workspace'}
          </span>
          {title && <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{title}</div>}
        </div>
      </div>

      <div className="topbar-right">
        {resolvedMode === 'recruiter' && activeRecruiter && (
          <span className={`tag ${verificationTagClass}`}>
            {activeRecruiter.verificationStatus}
          </span>
        )}

        {resolvedMode === 'candidate' && (
          <Link
            to="/app/notifications"
            className="icon-btn"
            aria-label={`Notifications (${unreadCount} unread)`}
            style={{ position: 'relative' }}
          >
            <BellIcon size={16} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '5px',
                  right: '6px',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--accent-orange)'
                }}
              />
            )}
          </Link>
        )}

        <Link
          to={
            resolvedMode === 'admin'
              ? '/admin'
              : resolvedMode === 'recruiter'
                ? '/recruiter/company'
                : '/app/profile'
          }
          className="tag"
          style={{ padding: '0.32rem 0.65rem' }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background:
                resolvedMode === 'admin'
                  ? 'var(--accent-coral)'
                  : resolvedMode === 'recruiter'
                    ? 'var(--accent-yellow)'
                    : 'var(--accent-sage)'
            }}
          />
          {resolvedMode === 'admin'
            ? 'Administrator'
            : resolvedMode === 'recruiter'
              ? activeRecruiter?.fullName?.split(' ')[0] || 'Recruiter'
              : candidate.name.split(' ')[0]}
        </Link>

        <button type="button" className="btn btn-ghost btn-sm" onClick={handleSignOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}
