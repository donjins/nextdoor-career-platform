import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { RECRUITER_JOB_STATUSES } from '../data/recruiterData';
import SearchBar from '../components/SearchBar';

export default function RecruiterJobs() {
  const {
    activeRecruiter,
    jobs,
    applications,
    updateRecruiterJobStatus,
    deleteRecruiterDraft
  } = useApp();

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const myJobs = useMemo(
    () => jobs.filter((j) => j.recruiterId === activeRecruiter?.id),
    [jobs, activeRecruiter?.id]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return myJobs.filter((j) => {
      if (statusFilter !== 'All' && j.status !== statusFilter) return false;
      if (q) {
        return `${j.title} ${j.location} ${j.skills.join(' ')}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [myJobs, statusFilter, search]);

  const isVerified = activeRecruiter?.verificationStatus === 'Verified';

  const statusTagClass = (status) => {
    if (status === 'Published') return 'tag-sage';
    if (status === 'Pending approval') return 'tag-yellow';
    if (status === 'Paused') return 'tag-orange';
    if (status === 'Closed') return 'tag-coral';
    return '';
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Job Lifecycle Management</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            My Jobs
          </h1>
          <p className="page-subtitle">
            Create drafts, publish open positions, pause hiring temporarily, or close filled roles.
          </p>
        </div>

        <Link to="/recruiter/post-job" className="btn btn-primary">
          + Post a Job
        </Link>
      </div>

      <div className="stack-sm">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search your job listings..."
          ariaLabel="Search recruiter jobs"
        />
        <div className="pill-row">
          <button
            type="button"
            className={`filter-pill ${statusFilter === 'All' ? 'active' : ''}`}
            onClick={() => setStatusFilter('All')}
          >
            All ({myJobs.length})
          </button>
          {RECRUITER_JOB_STATUSES.map((st) => (
            <button
              key={st}
              type="button"
              className={`filter-pill ${statusFilter === st ? 'active' : ''}`}
              onClick={() => setStatusFilter(st)}
            >
              {st} ({myJobs.filter((j) => j.status === st).length})
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state stack-sm">
          <h3>No job listings in this view</h3>
          <p className="text-secondary">
            Create a new job listing or adjust the status filter above.
          </p>
          <div>
            <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
              Post a Job
            </Link>
          </div>
        </div>
      ) : (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Role &amp; Location</th>
                <th>Work Mode</th>
                <th>Vacancies</th>
                <th>Applicants</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((job) => {
                const applicantCount = applications.filter(
                  (a) => a.jobId === job.id && a.status !== 'Saved' && a.status !== 'Withdrawn'
                ).length;

                return (
                  <tr key={job.id}>
                    <td>
                      <strong>{job.title}</strong>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        {job.location} · {job.employmentType || 'Full-time'}
                        {job.deadline ? ` · Deadline ${job.deadline}` : ''}
                      </div>
                    </td>
                    <td>{job.workMode}</td>
                    <td className="font-mono">{job.vacancies || 1}</td>
                    <td className="font-mono">{applicantCount}</td>
                    <td>
                      <span className={`tag ${statusTagClass(job.status)}`}>{job.status}</span>
                    </td>
                    <td>
                      <div className="flex-center" style={{ flexWrap: 'wrap' }}>
                        <Link
                          to={`/recruiter/edit-job/${job.id}`}
                          className="btn btn-secondary btn-sm"
                        >
                          Edit
                        </Link>

                        {job.status !== 'Published' && job.status !== 'Closed' && (
                          <button
                            type="button"
                            className="btn btn-sage btn-sm"
                            onClick={() =>
                              updateRecruiterJobStatus(
                                job.id,
                                isVerified ? 'Published' : 'Pending approval'
                              )
                            }
                          >
                            {isVerified ? 'Publish' : 'Submit Review'}
                          </button>
                        )}

                        {job.status === 'Published' && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => updateRecruiterJobStatus(job.id, 'Paused')}
                          >
                            Pause
                          </button>
                        )}

                        {(job.status === 'Published' || job.status === 'Paused') && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => updateRecruiterJobStatus(job.id, 'Closed')}
                          >
                            Close
                          </button>
                        )}

                        {job.status === 'Draft' && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ color: 'var(--accent-coral-ink)' }}
                            onClick={() => deleteRecruiterDraft(job.id)}
                          >
                            Delete Draft
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
