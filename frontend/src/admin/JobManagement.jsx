import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_CATEGORIES, JOB_SOURCES, EXPERIENCE_LEVELS } from '../data/jobs';
import SearchBar from '../components/SearchBar';

export default function JobManagement() {
  const { jobs, setJobs, approveRecruiterJobAdmin, notify } = useApp();
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    category: JOB_CATEGORIES[0],
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    experienceLevel: EXPERIENCE_LEVELS[1],
    salary: '₹12L – ₹16L / yr',
    source: JOB_SOURCES[0],
    skills: 'React, JavaScript, REST APIs',
    summary: '',
    applicationUrl: 'https://careers.example.com/role'
  });

  const filtered = jobs.filter((j) => {
    if (sourceFilter !== 'All' && j.source !== sourceFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(q);
    }
    return true;
  });

  const toggleActive = (id) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === id
          ? {
              ...j,
              isActive: !j.isActive,
              status: !j.isActive ? 'Published' : 'Paused'
            }
          : j
      )
    );
    notify('Job visibility updated');
  };

  const handleCreateJob = (e) => {
    e.preventDefault();
    const created = {
      id: `job-${Date.now()}`,
      title: newJob.title.trim(),
      company: newJob.company.trim(),
      companySummary: `${newJob.company.trim()} engineering organization.`,
      companySize: '50–150 employees',
      category: newJob.category,
      location: newJob.location,
      workMode: newJob.workMode,
      experienceLevel: newJob.experienceLevel,
      experienceYears: '1–3 years',
      salary: newJob.salary,
      source: newJob.source,
      postedLabel: 'Just now',
      isRecentlyPosted: true,
      isActive: true,
      featured: false,
      applicationUrl: newJob.applicationUrl,
      skills: newJob.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      summary: newJob.summary.trim() || 'Curated engineering opportunity.',
      responsibilities: [
        'Collaborate with product and engineering teams to deliver reliable features.',
        'Maintain clean code quality and technical documentation.'
      ],
      requirements: [
        'Strong programming fundamentals and problem-solving clarity.',
        'Experience with listed core technologies.'
      ]
    };

    setJobs((prev) => [created, ...prev]);
    setShowCreate(false);
    setNewJob({ ...newJob, title: '', company: '', summary: '' });
    notify('New job published to Discover feed');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Opportunity Curation</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Job Management
          </h1>
          <p className="page-subtitle">
            Curate, publish, or archive opportunities across company pages and permitted job
            sources.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setShowCreate(true)}>
          + Publish Job Listing
        </button>
      </div>

      <div className="discover-toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search role, company, or location..."
          ariaLabel="Search managed jobs"
        />
        <select
          className="select"
          style={{ width: 'auto', minWidth: '180px' }}
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
        >
          <option value="All">All sources</option>
          {JOB_SOURCES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Role &amp; Company</th>
              <th>Source</th>
              <th>Experience</th>
              <th>Work Mode</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((job) => (
              <tr key={job.id}>
                <td>
                  <strong>{job.title}</strong>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                    {job.company} · {job.location}
                  </div>
                </td>
                <td>
                  <span className="source-label">{job.source}</span>
                </td>
                <td>{job.experienceLevel}</td>
                <td>{job.workMode}</td>
                <td>
                  <span
                    className={`tag ${
                      job.status === 'Published' || (!job.status && job.isActive)
                        ? 'tag-sage'
                        : job.status === 'Pending approval'
                          ? 'tag-yellow'
                          : 'tag-coral'
                    }`}
                  >
                    {job.status || (job.isActive ? 'Published' : 'Archived')}
                  </span>
                </td>
                <td>
                  <div className="flex-center">
                    {job.status === 'Pending approval' && (
                      <button
                        type="button"
                        className="btn btn-sage btn-sm"
                        onClick={() => approveRecruiterJobAdmin(job.id)}
                      >
                        Approve &amp; Publish
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleActive(job.id)}
                    >
                      {job.isActive ? 'Pause' : 'Activate'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <div className="modal-backdrop" onClick={() => setShowCreate(false)} role="dialog" aria-modal="true">
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateJob}
          >
            <div className="flex-between">
              <span className="eyebrow">New Curated Listing</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowCreate(false)}
              >
                Cancel
              </button>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="adm-job-title">
                  Role title
                </label>
                <input
                  id="adm-job-title"
                  className="input"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="adm-job-comp">
                  Company
                </label>
                <input
                  id="adm-job-comp"
                  className="input"
                  required
                  value={newJob.company}
                  onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="adm-job-cat">
                  Category
                </label>
                <select
                  id="adm-job-cat"
                  className="select"
                  value={newJob.category}
                  onChange={(e) => setNewJob({ ...newJob, category: e.target.value })}
                >
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="adm-job-src">
                  Source
                </label>
                <select
                  id="adm-job-src"
                  className="select"
                  value={newJob.source}
                  onChange={(e) => setNewJob({ ...newJob, source: e.target.value })}
                >
                  {JOB_SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="adm-job-loc">
                  Location
                </label>
                <input
                  id="adm-job-loc"
                  className="input"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="adm-job-exp">
                  Experience Level
                </label>
                <select
                  id="adm-job-exp"
                  className="select"
                  value={newJob.experienceLevel}
                  onChange={(e) => setNewJob({ ...newJob, experienceLevel: e.target.value })}
                >
                  {EXPERIENCE_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="adm-job-skills">
                Required skills (comma separated)
              </label>
              <input
                id="adm-job-skills"
                className="input"
                value={newJob.skills}
                onChange={(e) => setNewJob({ ...newJob, skills: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="adm-job-summary">
                Summary
              </label>
              <textarea
                id="adm-job-summary"
                className="textarea"
                value={newJob.summary}
                onChange={(e) => setNewJob({ ...newJob, summary: e.target.value })}
              />
            </div>

            <div className="flex-between">
              <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                Publishes immediately to Candidate Discover
              </span>
              <button type="submit" className="btn btn-primary">
                Publish Job
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
