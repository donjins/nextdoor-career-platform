import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import JobCard from '../components/JobCard';

export default function SavedJobs() {
  const { jobs, candidate, savedJobIds, toggleSaveJob, applications, trackOrApplyJob } = useApp();
  const trackedIds = useMemo(
    () =>
      new Set(
        applications
          .filter((a) => !a.candidateId || a.candidateId === candidate.id)
          .map((a) => a.jobId)
      ),
    [applications, candidate.id]
  );

  const savedJobs = jobs.filter(
    (job) =>
      savedJobIds.includes(job.id) &&
      job.isActive &&
      (!job.status || job.status === 'Published')
  );

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Curated Shortlist</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Saved Jobs
          </h1>
          <p className="page-subtitle">
            Opportunities you bookmarked for deeper review or upcoming application deadlines.
          </p>
        </div>
        <Link to="/app/discover" className="btn btn-secondary">
          Discover More Roles
        </Link>
      </div>

      {savedJobs.length === 0 ? (
        <div className="empty-state stack-sm">
          <h3>Your shortlist is empty</h3>
          <p className="text-secondary">
            Bookmark roles from Discover or Recommended Jobs to compare them calmly here.
          </p>
          <div>
            <Link to="/app/discover" className="btn btn-primary">
              Browse Opportunities
            </Link>
          </div>
        </div>
      ) : (
        <div className="jobs-grid">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              variant="tile"
              isSaved={true}
              isTracked={trackedIds.has(job.id)}
              onToggleSave={toggleSaveJob}
              onTrack={(j) => trackOrApplyJob(j, 'Applied')}
            />
          ))}
        </div>
      )}
    </div>
  );
}
