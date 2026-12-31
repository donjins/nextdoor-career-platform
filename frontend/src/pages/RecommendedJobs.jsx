import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { computeJobMatch } from '../services/jobService';
import { ExternalLinkIcon, BookmarkIcon } from '../components/Icons';

export default function RecommendedJobs() {
  const { jobs, candidate, savedJobIds, toggleSaveJob, applications, trackOrApplyJob } = useApp();
  const [minMatch, setMinMatch] = useState(0);

  const trackedIds = useMemo(
    () =>
      new Set(
        applications
          .filter((a) => !a.candidateId || a.candidateId === candidate.id)
          .map((a) => a.jobId)
      ),
    [applications, candidate.id]
  );

  const rankedJobs = useMemo(() => {
    return jobs
      .filter((j) => j.isActive && (!j.status || j.status === 'Published'))
      .map((job) => ({
        job,
        match: computeJobMatch(job, candidate)
      }))
      .filter((entry) => entry.match.matchPercentage >= minMatch)
      .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
  }, [jobs, candidate, minMatch]);

  const getScoreTone = (pct) => {
    if (pct >= 80) return 'var(--accent-sage-ink)';
    if (pct >= 65) return 'var(--accent-orange-ink)';
    return 'var(--ink-secondary)';
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Transparent Profile Matching</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Recommended Jobs
          </h1>
          <p className="page-subtitle">
            Every recommendation explains why it fits your current skills ({candidate.skills.length}{' '}
            listed) and highlights exact gaps you can close before applying.
          </p>
        </div>

        <div className="pill-row">
          {[
            { label: 'All matches', value: 0 },
            { label: '70%+ fit', value: 70 },
            { label: '80%+ fit', value: 80 }
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`filter-pill ${minMatch === opt.value ? 'active' : ''}`}
              onClick={() => setMinMatch(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="stack-md">
        {rankedJobs.map(({ job, match }) => {
          const isSaved = savedJobIds.includes(job.id);
          const isTracked = trackedIds.has(job.id);
          return (
            <article key={job.id} className="match-row">
              <div className="match-score-box">
                <span className="eyebrow">Match</span>
                <div
                  className="match-score-num font-mono"
                  style={{ color: getScoreTone(match.matchPercentage), marginTop: '0.25rem' }}
                >
                  {match.matchPercentage}%
                </div>
                <div className="text-muted" style={{ fontSize: '0.74rem', marginTop: '0.25rem' }}>
                  {match.matchingSkills.length}/{job.skills.length} skills
                </div>
              </div>

              <div className="stack-sm">
                <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div>
                    <div className="flex-center" style={{ gap: '0.55rem', flexWrap: 'wrap' }}>
                      <Link to={`/app/jobs/${job.id}`} className="job-title-link">
                        {job.title}
                      </Link>
                      <span className="source-label">{job.source}</span>
                    </div>
                    <div className="job-meta-line" style={{ marginTop: '0.2rem' }}>
                      <strong>{job.company}</strong>
                      <span>·</span>
                      <span>{job.location}</span>
                      <span>·</span>
                      <span>{job.experienceLevel}</span>
                      <span>·</span>
                      <span className="font-mono">{job.salary}</span>
                    </div>
                  </div>

                  <div className="flex-center">
                    <button
                      type="button"
                      className={`icon-btn ${isSaved ? 'active' : ''}`}
                      onClick={() => toggleSaveJob(job.id)}
                      aria-label={isSaved ? 'Unsave job' : 'Save job'}
                    >
                      <BookmarkIcon size={15} filled={isSaved} />
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${isTracked ? 'btn-sage' : 'btn-secondary'}`}
                      onClick={() => trackOrApplyJob(job, 'Applied')}
                    >
                      {isTracked ? 'Tracked' : 'Mark Applied'}
                    </button>
                    <a
                      href={job.applicationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Apply on {job.source.split(' ')[0]} <ExternalLinkIcon size={13} />
                    </a>
                  </div>
                </div>

                <div
                  className="surface-paper"
                  style={{ padding: '0.85rem 1rem', fontSize: '0.88rem' }}
                >
                  <strong>Why this matches:</strong> {match.matchReason}
                </div>

                <div className="two-col-even" style={{ gap: '1rem' }}>
                  <div>
                    <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                      Matching skills
                    </div>
                    <div className="pill-row">
                      {match.matchingSkills.length > 0 ? (
                        match.matchingSkills.map((skill) => (
                          <span key={skill} className="tag tag-sage">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                          Transferable engineering fundamentals
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                      Missing skills to close
                    </div>
                    <div className="pill-row">
                      {match.missingSkills.length > 0 ? (
                        match.missingSkills.map((skill) => (
                          <Link key={skill} to="/app/learning" className="tag tag-coral">
                            {skill} -&gt; Practice
                          </Link>
                        ))
                      ) : (
                        <span className="tag tag-sage">All core requirements covered</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
