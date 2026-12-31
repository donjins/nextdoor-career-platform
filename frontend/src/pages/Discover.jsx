import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { JOB_SOURCES } from '../data/jobs';
import { computeJobMatch } from '../services/jobService';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import JobCard from '../components/JobCard';

const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  workMode: 'All',
  location: 'All',
  experienceLevel: 'All',
  source: 'All',
  recentOnly: false
};

export default function Discover() {
  const { jobs, savedJobIds, toggleSaveJob, applications, trackOrApplyJob, candidate } = useApp();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState('row');
  const [sortBy, setSortBy] = useState('recent');

  const trackedIds = useMemo(
    () =>
      new Set(
        applications
          .filter((a) => !a.candidateId || a.candidateId === candidate.id)
          .map((a) => a.jobId)
      ),
    [applications, candidate.id]
  );

  const filteredJobs = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    const list = jobs.filter((job) => {
      if (!job.isActive || (job.status && job.status !== 'Published')) return false;
      if (query) {
        const hay = `${job.title} ${job.company} ${job.location} ${job.skills.join(' ')} ${job.summary}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (filters.category !== 'All' && job.category !== filters.category) return false;
      if (filters.workMode !== 'All' && job.workMode !== filters.workMode) return false;
      if (filters.experienceLevel !== 'All' && job.experienceLevel !== filters.experienceLevel) {
        return false;
      }
      if (filters.source !== 'All' && job.source !== filters.source) return false;
      if (
        filters.location !== 'All' &&
        !job.location.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }
      if (filters.recentOnly && !job.isRecentlyPosted) return false;
      return true;
    });

    if (sortBy === 'match') {
      return [...list].sort(
        (a, b) =>
          computeJobMatch(b, candidate).matchPercentage -
          computeJobMatch(a, candidate).matchPercentage
      );
    }

    return [...list].sort((a, b) => Number(b.isRecentlyPosted) - Number(a.isRecentlyPosted));
  }, [jobs, filters, sortBy, candidate]);

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Multi-Source Opportunity Discovery</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Discover roles worth your attention
          </h1>
          <p className="page-subtitle">
            Curated openings from company career pages, LinkedIn, Naukri, and Unstop—attributed
            clearly with skill requirements upfront.
          </p>
        </div>
        <div className="pill-row">
          <button
            type="button"
            className={`filter-pill ${viewMode === 'row' ? 'active' : ''}`}
            onClick={() => setViewMode('row')}
          >
            Editorial List
          </button>
          <button
            type="button"
            className={`filter-pill ${viewMode === 'tile' ? 'active' : ''}`}
            onClick={() => setViewMode('tile')}
          >
            Grid View
          </button>
        </div>
      </div>

      <div className="discover-toolbar">
        <SearchBar
          value={filters.search}
          onChange={(search) => setFilters((prev) => ({ ...prev, search }))}
          placeholder="Search role, skill, company, or city (e.g., React, FastAPI, Bengaluru)..."
          ariaLabel="Search opportunities"
        />
        <select
          className="select"
          style={{ width: 'auto', minWidth: '170px' }}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort opportunities"
        >
          <option value="recent">Recently posted first</option>
          <option value="match">Best skill match</option>
        </select>
      </div>

      {/* Quick Source Pills */}
      <div className="pill-row">
        <span className="eyebrow" style={{ marginRight: '0.35rem' }}>
          Source:
        </span>
        {['All', ...JOB_SOURCES].map((src) => (
          <button
            key={src}
            type="button"
            className={`filter-pill ${filters.source === src ? 'active' : ''}`}
            onClick={() => setFilters((prev) => ({ ...prev, source: src }))}
          >
            {src}
          </button>
        ))}
      </div>

      <div className="discover-layout">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        <div>
          <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
            <span className="font-mono text-muted" style={{ fontSize: '0.8rem' }}>
              Showing {filteredJobs.length} opportunit{filteredJobs.length === 1 ? 'y' : 'ies'}
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="empty-state stack-sm">
              <h3>No roles match these exact filters</h3>
              <p className="text-secondary">
                Try clearing one of the source, location, or experience filters.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                >
                  Reset all filters
                </button>
              </div>
            </div>
          ) : viewMode === 'tile' ? (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  variant="tile"
                  isSaved={savedJobIds.includes(job.id)}
                  isTracked={trackedIds.has(job.id)}
                  onToggleSave={toggleSaveJob}
                  onTrack={(j) => trackOrApplyJob(j, 'Saved')}
                />
              ))}
            </div>
          ) : (
            <div style={{ borderTop: '1px solid var(--border-hairline)' }}>
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  variant="row"
                  isSaved={savedJobIds.includes(job.id)}
                  isTracked={trackedIds.has(job.id)}
                  onToggleSave={toggleSaveJob}
                  onTrack={(j) => trackOrApplyJob(j, 'Saved')}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
