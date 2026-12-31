import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';
import { HorizontalBarList, TrendLineChart } from '../components/Charts';

export default function RecruiterOverview() {
  const {
    activeRecruiter,
    jobs,
    applications,
    recruiterInterviews,
    recruiterActivities
  } = useApp();

  const myJobs = jobs.filter((j) => j.recruiterId === activeRecruiter?.id);
  const myJobIds = new Set(myJobs.map((j) => j.id));
  const myApps = applications.filter(
    (a) => myJobIds.has(a.jobId) && a.status !== 'Saved' && a.status !== 'Withdrawn'
  );
  const myInterviews = recruiterInterviews.filter(
    (i) => i.recruiterId === activeRecruiter?.id
  );

  const activeJobsCount = myJobs.filter((j) => j.status === 'Published').length;
  const newAppsCount = myApps.filter((a) => a.status === 'Applied').length;
  const shortlistedCount = myApps.filter((a) => a.status === 'Shortlisted').length;
  const scheduledInterviewsCount = myInterviews.filter(
    (i) => i.status === 'Scheduled' || i.status === 'Rescheduled'
  ).length;

  const isVerified = activeRecruiter?.verificationStatus === 'Verified';

  const weeklyHiringSeries = [
    { week: 'W1', applications: 4 },
    { week: 'W2', applications: 7 },
    { week: 'W3', applications: 6 },
    { week: 'W4', applications: 11 },
    { week: 'W5', applications: 9 },
    { week: 'W6', applications: Math.max(4, myApps.length) }
  ];

  const toneColorMap = {
    sage: 'var(--accent-sage)',
    yellow: 'var(--accent-yellow)',
    orange: 'var(--accent-orange)',
    pink: 'var(--accent-pink)'
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Recruiter Workspace · {activeRecruiter?.company?.name}</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Hiring Overview
          </h1>
          <p className="page-subtitle">
            {activeRecruiter?.fullName} ({activeRecruiter?.designation}) · Track open roles,
            incoming candidates, and upcoming interviews.
          </p>
        </div>

        <div className="flex-center" style={{ flexWrap: 'wrap' }}>
          <Link to="/recruiter/candidates" className="btn btn-secondary">
            Find Candidates
          </Link>
          <Link to="/recruiter/post-job" className="btn btn-primary">
            + Post a Job
          </Link>
        </div>
      </div>

      {!isVerified && (
        <div
          className="surface-paper flex-between"
          style={{ borderLeft: '3px solid var(--accent-yellow)', flexWrap: 'wrap' }}
        >
          <div className="stack-xs">
            <span className="tag tag-yellow" style={{ alignSelf: 'flex-start' }}>
              Verification Status: {activeRecruiter?.verificationStatus}
            </span>
            <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
              {activeRecruiter?.verificationStatus === 'Rejected'
                ? 'Your company verification was not approved. Update your Company Profile for review.'
                : 'Your company verification is Pending. You can prepare Draft jobs and update your Company Profile, while public publishing and candidate discovery unlock upon verification.'}
            </p>
          </div>
          <Link to="/recruiter/company" className="btn btn-secondary btn-sm">
            Review Company Profile
          </Link>
        </div>
      )}

      {/* 5 Key Recruiter Metrics */}
      <section className="pulse-strip pulse-strip-5">
        <div className="pulse-cell">
          <span className="eyebrow">Active Jobs</span>
          <div className="pulse-value tabular">{activeJobsCount}</div>
          <span className="text-muted" style={{ fontSize: '0.76rem' }}>
            {myJobs.length} total listings
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Total Applications</span>
          <div className="pulse-value tabular">{myApps.length}</div>
          <span className="text-muted" style={{ fontSize: '0.76rem' }}>
            Across company roles
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">New Applications</span>
          <div className="pulse-value tabular">{newAppsCount}</div>
          <span className="text-muted" style={{ fontSize: '0.76rem' }}>
            Awaiting review
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Shortlisted</span>
          <div className="pulse-value tabular">{shortlistedCount}</div>
          <span className="text-muted" style={{ fontSize: '0.76rem' }}>
            Ready for interviews
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Interviews Scheduled</span>
          <div className="pulse-value tabular">{scheduledInterviewsCount}</div>
          <span className="text-muted" style={{ fontSize: '0.76rem' }}>
            Online &amp; in-person
          </span>
        </div>
      </section>

      <div className="dashboard-split">
        <div className="stack-lg">
          {/* Recent Candidate Applications */}
          <section className="surface-bordered stack-sm">
            <div className="flex-between">
              <h2 className="section-heading">Recent candidate applications</h2>
              <Link to="/recruiter/applications" className="btn btn-ghost btn-sm">
                Open Pipeline
              </Link>
            </div>
            {myApps.length === 0 ? (
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                No candidate applications received yet.
              </p>
            ) : (
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Role</th>
                      <th>Applied</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myApps.slice(0, 5).map((app) => (
                      <tr key={app.id}>
                        <td>
                          <strong>{app.candidateName || 'Candidate'}</strong>
                          <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                            {(app.candidateSkills || []).slice(0, 3).join(' · ')}
                          </div>
                        </td>
                        <td>{app.role}</td>
                        <td className="font-mono">{app.appliedDate || app.lastUpdated}</td>
                        <td>
                          <StatusBadge status={app.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Job Performance Overview */}
          <section className="surface-paper stack-md">
            <div className="flex-between">
              <div>
                <h2 className="section-heading">Job performance overview</h2>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Applicant volume per open or active job listing
                </p>
              </div>
              <Link to="/recruiter/jobs" className="btn btn-ghost btn-sm">
                Manage Jobs
              </Link>
            </div>

            {myJobs.length > 0 ? (
              <HorizontalBarList
                max={Math.max(5, myApps.length)}
                valueSuffix=" apps"
                items={myJobs.map((job) => {
                  const count = myApps.filter((a) => a.jobId === job.id).length;
                  return {
                    label: `${job.title} (${job.status})`,
                    value: count,
                    tone: job.status === 'Published' ? 'sage' : 'yellow'
                  };
                })}
              />
            ) : (
              <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                Post your first job listing to track performance here.
              </p>
            )}

            <div className="surface-ruled">
              <TrendLineChart
                data={weeklyHiringSeries}
                valueKey="applications"
                labelKey="week"
                unit=" apps"
                height={170}
              />
            </div>
          </section>
        </div>

        {/* Right Rail: Recent Activity & Upcoming Interviews */}
        <div className="stack-lg">
          <section className="surface-paper stack-sm">
            <div className="flex-between">
              <h2 className="section-heading">Upcoming interviews</h2>
              <Link to="/recruiter/interviews" className="btn btn-ghost btn-sm">
                All
              </Link>
            </div>
            {myInterviews.length === 0 ? (
              <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                No interviews scheduled yet.
              </p>
            ) : (
              <div className="stack-sm">
                {myInterviews.slice(0, 3).map((iv) => (
                  <div
                    key={iv.id}
                    style={{
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid var(--border-hairline)'
                    }}
                  >
                    <div className="flex-between">
                      <strong style={{ fontSize: '0.88rem' }}>{iv.candidateName}</strong>
                      <span className="tag tag-sage">{iv.interviewType}</span>
                    </div>
                    <div className="text-secondary" style={{ fontSize: '0.82rem', marginTop: '0.15rem' }}>
                      {iv.roundTitle}
                    </div>
                    <div className="font-mono text-muted" style={{ fontSize: '0.75rem', marginTop: '0.15rem' }}>
                      {iv.scheduledDate} · {iv.scheduledTime}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="surface-bordered stack-sm">
            <h2 className="section-heading">Recent activity</h2>
            <div>
              {recruiterActivities.slice(0, 5).map((act) => (
                <div key={act.id} className="activity-feed-item">
                  <span
                    className="activity-dot"
                    style={{ background: toneColorMap[act.tone] || 'var(--ink-primary)' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.86rem' }}>{act.text}</div>
                    <div className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                      {act.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
