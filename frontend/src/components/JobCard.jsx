import React from 'react';
import { Link } from 'react-router-dom';
import { BookmarkIcon, ExternalLinkIcon } from './Icons';

export default function JobCard({
  job,
  variant = 'row',
  isSaved = false,
  isTracked = false,
  onToggleSave,
  onTrack
}) {
  if (variant === 'tile') {
    return (
      <article className="job-card-tile">
        <div className="stack-sm">
          <div className="flex-between">
            <span className="source-label">{job.source}</span>
            <div className="flex-center">
              {job.isRecentlyPosted && <span className="tag tag-yellow">New</span>}
              <button
                type="button"
                className={`icon-btn ${isSaved ? 'active' : ''}`}
                onClick={() => onToggleSave?.(job.id)}
                aria-label={isSaved ? 'Unsave job' : 'Save job'}
              >
                <BookmarkIcon size={15} filled={isSaved} />
              </button>
            </div>
          </div>

          <div>
            <Link to={`/app/jobs/${job.id}`} className="job-title-link">
              {job.title}
            </Link>
            <div className="job-meta-line" style={{ marginTop: '0.25rem' }}>
              <strong>{job.company}</strong>
              <span>{job.location}</span>
              <span>{job.workMode}</span>
            </div>
          </div>

          <p className="text-secondary" style={{ fontSize: '0.86rem' }}>
            {job.summary}
          </p>

          <div className="pill-row">
            {job.skills.slice(0, 4).map((skill) => (
              <span key={skill} className="tag">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-between surface-ruled" style={{ paddingTop: '0.85rem' }}>
          <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
            {job.experienceYears} · {job.postedLabel}
          </span>
          <div className="flex-center">
            <Link to={`/app/jobs/${job.id}`} className="btn btn-secondary btn-sm">
              Details
            </Link>
            {onTrack && (
              <button
                type="button"
                className={`btn btn-sm ${isTracked ? 'btn-sage' : 'btn-primary'}`}
                onClick={() => onTrack(job)}
              >
                {isTracked ? 'Tracked' : 'Track'}
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="job-row">
      <div className="stack-xs">
        <div className="flex-center" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
          <Link to={`/app/jobs/${job.id}`} className="job-title-link">
            {job.title}
          </Link>
          {job.isRecentlyPosted && <span className="tag tag-yellow">Recently posted</span>}
          <span className="source-label">{job.source}</span>
        </div>

        <div className="job-meta-line">
          <strong>{job.company}</strong>
          <span>·</span>
          <span>{job.location}</span>
          <span>·</span>
          <span>{job.workMode}</span>
          <span>·</span>
          <span>{job.experienceLevel}</span>
          <span>·</span>
          <span className="font-mono">{job.salary}</span>
        </div>

        <p className="text-secondary" style={{ fontSize: '0.88rem', maxWidth: '72ch' }}>
          {job.summary}
        </p>

        <div className="pill-row" style={{ marginTop: '0.25rem' }}>
          {job.skills.slice(0, 5).map((skill) => (
            <span key={skill} className="tag">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="stack-xs" style={{ alignItems: 'flex-end' }}>
        <span className="font-mono text-muted" style={{ fontSize: '0.75rem' }}>
          {job.postedLabel}
        </span>
        <div className="flex-center" style={{ marginTop: '0.25rem' }}>
          <button
            type="button"
            className={`icon-btn ${isSaved ? 'active' : ''}`}
            onClick={() => onToggleSave?.(job.id)}
            aria-label={isSaved ? 'Unsave job' : 'Save job'}
          >
            <BookmarkIcon size={15} filled={isSaved} />
          </button>
          <Link to={`/app/jobs/${job.id}`} className="btn btn-secondary btn-sm">
            Inspect
          </Link>
          {onTrack && (
            <button
              type="button"
              className={`btn btn-sm ${isTracked ? 'btn-sage' : 'btn-primary'}`}
              onClick={() => onTrack(job)}
            >
              {isTracked ? 'Tracked' : 'Track'}
            </button>
          )}
          <a
            href={job.applicationUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn"
            aria-label={`Open original posting at ${job.source}`}
          >
            <ExternalLinkIcon size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
