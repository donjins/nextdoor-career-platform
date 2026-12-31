import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { computeJobMatch } from '../services/jobService';
import ProgressBar from '../components/ProgressBar';
import StatusBadge from '../components/StatusBadge';
import { TrendLineChart } from '../components/Charts';
import { ArrowRightIcon } from '../components/Icons';

export default function Dashboard() {
  const {
    candidate,
    jobs,
    applications,
    technicalFields,
    exams,
    attempts,
    learningResources,
    savedJobIds,
    toggleSaveJob
  } = useApp();

  const firstName = candidate.name.split(' ')[0];
  const preferredList = candidate.preferredFields || [];

  const myApplications = applications.filter(
    (a) => !a.candidateId || a.candidateId === candidate.id
  );

  const activeApps = myApplications.filter(
    (a) => !['Rejected', 'Withdrawn'].includes(a.status)
  );

  const recommended = jobs
    .filter((j) => j.isActive && (!j.status || j.status === 'Published'))
    .map((job) => ({ job, match: computeJobMatch(job, candidate) }))
    .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage)
    .slice(0, 3);

  const recentlyDiscovered = jobs
    .filter((j) => j.isActive && (!j.status || j.status === 'Published') && j.isRecentlyPosted)
    .slice(0, 3);

  const activeFieldIds = new Set(technicalFields.filter((f) => f.active).map((f) => f.id));
  const upcomingExams = exams
    .filter((e) => e.published && activeFieldIds.has(e.fieldId))
    .slice(0, 2);

  const focusLearning = learningResources.filter((r) => !r.completed).slice(0, 3);
  const releasedAttempts = attempts.filter((a) => a.resultsReleased);
  const latestAttempt = releasedAttempts[0] || attempts[0] || null;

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
          <span className="eyebrow">Personal Career Workspace</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Good morning, {firstName}.
          </h1>
          <p className="page-subtitle">
            {candidate.headline}
            {preferredList.length > 0 ? ` · Focus: ${preferredList.join(', ')}` : ''}. You have{' '}
            {focusLearning.length} active study focus areas.
          </p>
        </div>
        <div className="flex-center" style={{ flexWrap: 'wrap' }}>
          <Link to="/app/assessments" className="btn btn-secondary">
            Technical Assessments
          </Link>
          <Link to="/app/discover" className="btn btn-primary">
            Explore Roles <ArrowRightIcon />
          </Link>
        </div>
      </div>

      {/* Career & Weekly Progress Pulse Strip */}
      <section className="pulse-strip" aria-label="Career progress summary">
        <div className="pulse-cell">
          <span className="eyebrow">Preferred Fields</span>
          <div className="pulse-value tabular">{preferredList.length}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            {preferredList[0] || 'Open to all technical tracks'}
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Weekly Study Goal</span>
          <div className="pulse-value tabular">
            {candidate.careerProgress.weeklyCompletedHours} / {candidate.careerProgress.weeklyGoalHours}h
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            {candidate.careerProgress.streakDays}-day active streak
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Latest Field Result</span>
          <div className="pulse-value tabular">
            {latestAttempt ? `${latestAttempt.percentage}%` : '—'}
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            {latestAttempt ? latestAttempt.fieldName : 'No field exams yet'}
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Active Pipeline</span>
          <div className="pulse-value tabular">{activeApps.length}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            {myApplications.filter((a) => a.status === 'Interview Scheduled').length} interview scheduled
          </span>
        </div>
      </section>

      <div className="dashboard-split">
        {/* Main Left Column */}
        <div className="stack-lg">
          {/* Recommended Jobs Spotlight */}
          <section>
            <div className="flex-between" style={{ marginBottom: '0.9rem' }}>
              <div>
                <h2 className="section-heading">Recommended for your profile</h2>
                <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                  Ranked by technical skill overlap, preferred fields, and location fit
                </p>
              </div>
              <Link to="/app/recommended" className="btn btn-ghost btn-sm">
                View all matches
              </Link>
            </div>

            <div className="stack-sm">
              {recommended.map(({ job, match }) => (
                <div key={job.id} className="surface-bordered">
                  <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <div className="flex-center" style={{ gap: '0.55rem', flexWrap: 'wrap' }}>
                        <Link to={`/app/jobs/${job.id}`} className="job-title-link">
                          {job.title}
                        </Link>
                        <span className="source-label">{job.source}</span>
                      </div>
                      <div className="job-meta-line" style={{ marginTop: '0.2rem' }}>
                        <strong>{job.company}</strong>
                        <span>{job.location}</span>
                        <span>{job.workMode}</span>
                      </div>
                    </div>
                    <span className="tag tag-sage font-mono">{match.matchPercentage}% match</span>
                  </div>

                  <p className="text-secondary" style={{ fontSize: '0.86rem', marginTop: '0.65rem' }}>
                    {match.matchReason}
                  </p>

                  <div className="flex-between" style={{ marginTop: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div className="pill-row">
                      {match.matchingSkills.slice(0, 3).map((s) => (
                        <span key={s} className="tag tag-sage">
                          {s}
                        </span>
                      ))}
                      {match.missingSkills.slice(0, 2).map((s) => (
                        <span key={s} className="tag tag-yellow">
                          Missing: {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex-center">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => toggleSaveJob(job.id)}
                      >
                        {savedJobIds.includes(job.id) ? 'Saved' : 'Save'}
                      </button>
                      <Link to={`/app/jobs/${job.id}`} className="btn btn-secondary btn-sm">
                        Inspect
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recently Discovered Opportunities */}
          <section>
            <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
              <h2 className="section-heading">Recently discovered opportunities</h2>
              <Link to="/app/discover" className="btn btn-ghost btn-sm">
                Open Discover
              </Link>
            </div>
            <div>
              {recentlyDiscovered.map((job) => (
                <div
                  key={job.id}
                  className="flex-between"
                  style={{
                    padding: '0.9rem 0',
                    borderBottom: '1px solid var(--border-hairline)',
                    flexWrap: 'wrap'
                  }}
                >
                  <div>
                    <div className="flex-center" style={{ gap: '0.5rem' }}>
                      <Link to={`/app/jobs/${job.id}`} style={{ fontWeight: 600 }}>
                        {job.title}
                      </Link>
                      <span className="tag tag-yellow">New · {job.postedLabel}</span>
                    </div>
                    <div className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.15rem' }}>
                      {job.company} · {job.location} · <span className="font-mono">{job.source}</span>
                    </div>
                  </div>
                  <Link to={`/app/jobs/${job.id}`} className="btn btn-secondary btn-sm">
                    View brief
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Weekly Progress Trend */}
          <section className="surface-paper">
            <div className="flex-between" style={{ marginBottom: '0.85rem' }}>
              <div>
                <h2 className="section-heading">Weekly study &amp; retention</h2>
                <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                  Practice consistency and concept retention over the last 6 weeks
                </p>
              </div>
              <Link to="/app/analytics" className="btn btn-ghost btn-sm">
                Full Analytics
              </Link>
            </div>
            <TrendLineChart
              data={candidate.careerProgress.weeklySeries}
              valueKey="score"
              secondaryKey="retention"
              labelKey="week"
              height={175}
            />
          </section>
        </div>

        {/* Right Side Workspace Rail */}
        <div className="stack-lg">
          {/* Active Applications Quick Look */}
          <section className="surface-paper">
            <div className="flex-between" style={{ marginBottom: '0.9rem' }}>
              <h2 className="section-heading">Application spotlight</h2>
              <Link to="/app/applications" className="btn btn-ghost btn-sm">
                Tracker
              </Link>
            </div>
            <div className="stack-sm">
              {myApplications.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  style={{
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid var(--border-hairline)'
                  }}
                >
                  <div className="flex-between" style={{ gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{app.company}</strong>
                    <StatusBadge status={app.status} />
                  </div>
                  <div className="text-secondary" style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>
                    {app.role}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Role-Based Examinations */}
          <section className="surface-bordered">
            <div className="flex-between" style={{ marginBottom: '0.9rem' }}>
              <h2 className="section-heading">Role-based examinations</h2>
              <Link to="/app/assessments" className="btn btn-ghost btn-sm">
                All Fields
              </Link>
            </div>
            <div className="stack-sm">
              {upcomingExams.map((ex) => {
                const field = technicalFields.find((f) => f.id === ex.fieldId);
                return (
                  <div
                    key={ex.id}
                    style={{
                      paddingBottom: '0.8rem',
                      borderBottom: '1px solid var(--border-hairline)'
                    }}
                  >
                    <div className="flex-between">
                      <span className="tag tag-orange">{field?.name}</span>
                      <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                        {ex.durationMinutes} mins · {ex.totalQuestions} MCQs
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '0.4rem' }}>
                      {ex.title}
                    </div>
                    <Link
                      to={`/app/assessments?field=${ex.fieldId}`}
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '0.55rem' }}
                    >
                      View field exam
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Skill Improvement */}
          <section className="surface-bordered">
            <div className="flex-between" style={{ marginBottom: '0.9rem' }}>
              <h2 className="section-heading">Skill improvement</h2>
              <Link to="/app/learning" className="btn btn-ghost btn-sm">
                Learning
              </Link>
            </div>
            <div className="stack-sm">
              {focusLearning.map((item) => (
                <div key={item.id} className="stack-xs">
                  <div className="flex-between" style={{ fontSize: '0.86rem' }}>
                    <span style={{ fontWeight: 500 }}>{item.title}</span>
                    <span className="font-mono text-muted">{item.progress}%</span>
                  </div>
                  <ProgressBar value={item.progress} tone="orange" thin />
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <h2 className="section-heading" style={{ marginBottom: '0.6rem' }}>
              Recent activity
            </h2>
            <div>
              {candidate.recentActivities.slice(0, 4).map((act) => (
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
