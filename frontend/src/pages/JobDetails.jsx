import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { computeJobMatch } from '../services/jobService';
import { APPLICATION_STATUSES } from '../data/applications';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';
import { BookmarkIcon, ExternalLinkIcon } from '../components/Icons';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    jobs,
    candidate,
    savedJobIds,
    toggleSaveJob,
    applications,
    trackOrApplyJob,
    updateApplicationStatus
  } = useApp();

  const job = jobs.find((j) => j.id === id);
  const existingApp = applications.find(
    (a) => a.jobId === id && (!a.candidateId || a.candidateId === candidate.id)
  );
  const [selectedStatus, setSelectedStatus] = useState(existingApp?.status || 'Applied');

  if (!job) {
    return (
      <div className="empty-state stack-sm">
        <h2>Opportunity not found</h2>
        <p className="text-secondary">This listing may have been archived or removed.</p>
        <div>
          <Link to="/app/discover" className="btn btn-primary">
            Back to Discover
          </Link>
        </div>
      </div>
    );
  }

  const match = computeJobMatch(job, candidate);
  const isSaved = savedJobIds.includes(job.id);

  const handleTrackSubmit = () => {
    if (existingApp) {
      updateApplicationStatus(existingApp.id, selectedStatus);
    } else {
      trackOrApplyJob(job, selectedStatus);
    }
  };

  return (
    <div className="stack-lg">
      <div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(-1)}
          style={{ paddingLeft: 0 }}
        >
          ← Back
        </button>
      </div>

      <div className="job-detail-layout">
        {/* Main Editorial Brief */}
        <article className="stack-lg">
          <header style={{ borderBottom: '1px solid var(--border-hairline)', paddingBottom: '1.5rem' }}>
            <div className="flex-center" style={{ gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
              <span className="source-label">{job.source}</span>
              <span className="tag">{job.category}</span>
              {job.isRecentlyPosted && <span className="tag tag-yellow">Posted {job.postedLabel}</span>}
            </div>
            <h1 className="page-title">{job.title}</h1>
            <div className="job-meta-line" style={{ marginTop: '0.6rem', fontSize: '0.95rem' }}>
              <strong>{job.company}</strong>
              <span>·</span>
              <span>{job.location}</span>
              <span>·</span>
              <span>{job.workMode}</span>
              <span>·</span>
              <span>{job.experienceYears}</span>
              <span>·</span>
              <span className="font-mono">{job.salary}</span>
            </div>
          </header>

          <section className="stack-sm">
            <h2 className="section-heading">About {job.company}</h2>
            <p className="text-secondary">{job.companySummary}</p>
            <div className="pill-row">
              <span className="tag">Company size: {job.companySize}</span>
              <span className="tag">Level: {job.experienceLevel}</span>
            </div>
          </section>

          <section className="stack-sm">
            <h2 className="section-heading">Role overview</h2>
            <p className="text-secondary">{job.summary}</p>
          </section>

          <section className="stack-sm">
            <h2 className="section-heading">Key responsibilities</h2>
            <ul className="stack-xs" style={{ paddingLeft: '1.1rem', listStyle: 'disc' }}>
              {job.responsibilities.map((item) => (
                <li key={item} className="text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="stack-sm">
            <h2 className="section-heading">Requirements</h2>
            <ul className="stack-xs" style={{ paddingLeft: '1.1rem', listStyle: 'disc' }}>
              {job.requirements.map((item) => (
                <li key={item} className="text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="stack-sm">
            <h2 className="section-heading">Skills alignment</h2>
            <div className="pill-row">
              {match.matchingSkills.map((s) => (
                <span key={s} className="tag tag-sage">
                  Matched: {s}
                </span>
              ))}
              {match.missingSkills.map((s) => (
                <Link key={s} to="/app/learning" className="tag tag-orange">
                  Gap: {s}
                </Link>
              ))}
            </div>
          </section>
        </article>

        {/* Sticky Action Rail */}
        <aside className="job-detail-rail stack-md">
          <div className="surface-paper stack-md">
            <div>
              <span className="eyebrow">Profile Fit</span>
              <div className="flex-between" style={{ marginTop: '0.35rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '1.75rem', fontWeight: 700 }} className="font-mono">
                  {match.matchPercentage}%
                </span>
                <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                  {match.matchingSkills.length} of {job.skills.length} skills
                </span>
              </div>
              <ProgressBar value={match.matchPercentage} tone="sage" />
              <p className="text-secondary" style={{ fontSize: '0.85rem', marginTop: '0.75rem' }}>
                {match.matchReason}
              </p>
            </div>

            <div className="stack-sm surface-ruled">
              <a
                href={job.applicationUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
              >
                Apply on {job.source} <ExternalLinkIcon />
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%' }}
                onClick={() => toggleSaveJob(job.id)}
              >
                <BookmarkIcon size={15} filled={isSaved} />
                {isSaved ? 'Saved in shortlist' : 'Save for later'}
              </button>
            </div>

            <div className="stack-sm surface-ruled">
              <div className="flex-between">
                <span className="eyebrow">Application Tracker</span>
                {existingApp && <StatusBadge status={existingApp.status} />}
              </div>
              <div className="field">
                <label className="field-label" htmlFor="detail-track-status">
                  {existingApp ? 'Update status' : 'Log status in tracker'}
                </label>
                <select
                  id="detail-track-status"
                  className="select"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" className="btn btn-sage" onClick={handleTrackSubmit}>
                {existingApp ? 'Update Tracker Status' : 'Add to Application Tracker'}
              </button>
              {existingApp && (
                <Link
                  to="/app/applications"
                  className="text-secondary"
                  style={{ fontSize: '0.82rem', textDecoration: 'underline' }}
                >
                  Open full timeline &amp; interview notes -&gt;
                </Link>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
