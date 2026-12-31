import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandMark } from './Icons';
import { useApp } from '../context/AppContext';

export default function Sidebar({ isOpen, onClose, mode = 'candidate' }) {
  const {
    candidate,
    jobs,
    savedJobIds,
    applications,
    notifications,
    activeRecruiter,
    savedCandidateIds,
    recruiterInterviews,
    logoutUser
  } = useApp();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const myCandidateApps = applications.filter(
    (a) => !a.candidateId || a.candidateId === candidate.id
  );

  const recruiterJobs = jobs.filter((j) => j.recruiterId === activeRecruiter?.id);
  const recruiterJobIds = new Set(recruiterJobs.map((j) => j.id));
  const recruiterAppsCount = applications.filter(
    (a) => recruiterJobIds.has(a.jobId) && a.status !== 'Saved' && a.status !== 'Withdrawn'
  ).length;
  const recruiterInterviewsCount = recruiterInterviews.filter(
    (i) => i.recruiterId === activeRecruiter?.id
  ).length;

  const candidateGroups = [
    {
      label: 'Workspace',
      items: [
        { to: '/app/dashboard', label: 'Dashboard' },
        { to: '/app/discover', label: 'Discover' },
        { to: '/app/recommended', label: 'Recommended' },
        { to: '/app/saved', label: 'Saved Jobs', count: savedJobIds.length },
        { to: '/app/applications', label: 'Applications', count: myCandidateApps.length }
      ]
    },
    {
      label: 'Growth & Proof',
      items: [
        { to: '/app/assessments', label: 'Assessments' },
        { to: '/app/results', label: 'Results' },
        { to: '/app/learning', label: 'Learning' },
        { to: '/app/analytics', label: 'Skill Analytics' }
      ]
    },
    {
      label: 'Account',
      items: [
        { to: '/app/profile', label: 'Profile' },
        { to: '/app/notifications', label: 'Notifications', count: unreadCount || undefined }
      ]
    }
  ];

  const recruiterGroups = [
    {
      label: 'Hiring Workspace',
      items: [
        { to: '/recruiter', label: 'Overview', end: true },
        { to: '/recruiter/jobs', label: 'My Jobs', count: recruiterJobs.length },
        { to: '/recruiter/post-job', label: 'Post a Job' },
        { to: '/recruiter/candidates', label: 'Find Candidates' }
      ]
    },
    {
      label: 'Pipeline',
      items: [
        { to: '/recruiter/applications', label: 'Applications', count: recruiterAppsCount },
        { to: '/recruiter/interviews', label: 'Interviews', count: recruiterInterviewsCount },
        { to: '/recruiter/saved', label: 'Saved Candidates', count: savedCandidateIds.length }
      ]
    },
    {
      label: 'Organization',
      items: [
        { to: '/recruiter/company', label: 'Company Profile' },
        { to: '/recruiter/settings', label: 'Settings' }
      ]
    }
  ];

  const adminGroups = [
    {
      label: 'Operations',
      items: [
        { to: '/admin', label: 'Overview', end: true },
        { to: '/admin/candidates', label: 'Candidates' },
        { to: '/admin/jobs', label: 'Job Management' }
      ]
    },
    {
      label: 'Curriculum & Exams',
      items: [
        { to: '/admin/fields', label: 'Fields & Topics' },
        { to: '/admin/questions', label: 'Question Bank' },
        { to: '/admin/assessments', label: 'Examinations' },
        { to: '/admin/resources', label: 'Learning Resources' }
      ]
    },
    {
      label: 'Insights',
      items: [{ to: '/admin/analytics', label: 'Platform Analytics' }]
    }
  ];

  const groups =
    mode === 'admin'
      ? adminGroups
      : mode === 'recruiter'
        ? recruiterGroups
        : candidateGroups;

  const handleSwitchAccount = () => {
    logoutUser();
    onClose?.();
    navigate('/login');
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${mode === 'admin' ? 'sidebar-admin' : ''} ${
          isOpen ? 'open' : ''
        }`}
      >
        <div>
          <div className="sidebar-header">
            <Link to="/" className="brand-mark" onClick={onClose}>
              <BrandMark />
              <span>NEXTDOOR</span>
            </Link>
            {mode === 'admin' && <span className="tag tag-coral">Admin</span>}
            {mode === 'recruiter' && <span className="tag tag-yellow">Recruiter</span>}
          </div>

          <nav
            className="sidebar-nav"
            aria-label={
              mode === 'admin'
                ? 'Admin navigation'
                : mode === 'recruiter'
                  ? 'Recruiter navigation'
                  : 'Candidate navigation'
            }
          >
            {groups.map((group) => (
              <div key={group.label}>
                <div className="sidebar-group-label">{group.label}</div>
                <div className="sidebar-links">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                      <span className="sidebar-link-main">{item.label}</span>
                      {item.count !== undefined && (
                        <span className="sidebar-count">{item.count}</span>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <button type="button" className="workspace-switcher" onClick={handleSwitchAccount}>
            <span>Account &amp; Role Sign-in</span>
            <span className="font-mono text-muted">-&gt;</span>
          </button>
          <div className="flex-between" style={{ fontSize: '0.78rem', padding: '0 0.25rem' }}>
            <Link to="/about" className="text-muted" onClick={onClose}>
              About
            </Link>
            <Link to="/" className="text-muted" onClick={onClose}>
              Public home
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
