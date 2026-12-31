import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { APPLICATION_STATUSES } from '../data/applications';
import { PIPELINE_GROUPS } from '../services/applicationService';
import StatusBadge from '../components/StatusBadge';
import SearchBar from '../components/SearchBar';
import { ExternalLinkIcon } from '../components/Icons';

export default function Applications() {
  const { applications, candidate, updateApplicationStatus, updateApplicationNotes } = useApp();

  const myApplications = useMemo(
    () => applications.filter((a) => !a.candidateId || a.candidateId === candidate.id),
    [applications, candidate.id]
  );

  const [viewMode, setViewMode] = useState('workspace');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(myApplications[0]?.id || null);

  const [noteDraft, setNoteDraft] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return myApplications.filter((app) => {
      if (statusFilter !== 'All' && app.status !== statusFilter) return false;
      if (q) {
        const hay = `${app.role} ${app.company} ${app.location} ${app.source} ${app.notes || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [myApplications, statusFilter, search]);

  const selectedApp =
    myApplications.find((a) => a.id === selectedId) || filteredApps[0] || myApplications[0] || null;

  useEffect(() => {
    if (selectedApp) {
      setNoteDraft(selectedApp.notes || '');
    }
  }, [selectedApp?.id]);

  const statusCounts = useMemo(() => {
    const map = {};
    APPLICATION_STATUSES.forEach((s) => {
      map[s] = 0;
    });
    myApplications.forEach((a) => {
      map[a.status] = (map[a.status] || 0) + 1;
    });
    return map;
  }, [myApplications]);

  const handleStatusChange = (appId, nextStatus) => {
    updateApplicationStatus(appId, nextStatus, statusNote);
    setStatusNote('');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Pipeline &amp; Chronological History</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Application Tracker
          </h1>
          <p className="page-subtitle">
            Follow every opportunity from bookmark to offer—with status timelines, interview
            schedules, and private preparation notes.
          </p>
        </div>

        <div className="pill-row">
          <button
            type="button"
            className={`filter-pill ${viewMode === 'workspace' ? 'active' : ''}`}
            onClick={() => setViewMode('workspace')}
          >
            Timeline Inspector
          </button>
          <button
            type="button"
            className={`filter-pill ${viewMode === 'board' ? 'active' : ''}`}
            onClick={() => setViewMode('board')}
          >
            Stage Board
          </button>
        </div>
      </div>

      {/* Overview Strip */}
      <section className="tracker-overview-strip" aria-label="Application overview">
        {PIPELINE_GROUPS.map((group) => {
          const count = group.statuses.reduce((sum, s) => sum + (statusCounts[s] || 0), 0);
          return (
            <div key={group.id} className="tracker-stage-box">
              <span className="eyebrow">{group.label}</span>
              <div className="pulse-value tabular" style={{ fontSize: '1.5rem' }}>
                {count}
              </div>
              <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                {group.statuses.join(' · ')}
              </div>
            </div>
          );
        })}
      </section>

      {/* Search & Status Filter Pills */}
      <div className="stack-sm">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search company, role, source, or notes..."
          ariaLabel="Search applications"
        />
        <div className="pill-row">
          <button
            type="button"
            className={`filter-pill ${statusFilter === 'All' ? 'active' : ''}`}
            onClick={() => setStatusFilter('All')}
          >
            All ({myApplications.length})
          </button>
          {APPLICATION_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status} ({statusCounts[status] || 0})
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'board' ? (
        <div className="pipeline-columns">
          {PIPELINE_GROUPS.map((group) => {
            const items = filteredApps.filter((a) => group.statuses.includes(a.status));
            return (
              <div key={group.id} className="pipeline-col stack-sm">
                <div className="flex-between">
                  <strong style={{ fontSize: '0.88rem' }}>{group.label}</strong>
                  <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
                    {items.length}
                  </span>
                </div>
                {items.length === 0 ? (
                  <p className="text-muted" style={{ fontSize: '0.82rem', paddingTop: '0.5rem' }}>
                    No applications in this stage.
                  </p>
                ) : (
                  items.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      className={`tracker-item ${selectedApp?.id === app.id ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedId(app.id);
                        setViewMode('workspace');
                      }}
                    >
                      <div className="flex-between" style={{ gap: '0.4rem', marginBottom: '0.35rem' }}>
                        <span className="source-label">{app.source}</span>
                        <StatusBadge status={app.status} />
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{app.role}</div>
                      <div className="text-secondary" style={{ fontSize: '0.82rem', marginTop: '0.15rem' }}>
                        {app.company}
                      </div>
                      <div className="font-mono text-muted" style={{ fontSize: '0.74rem', marginTop: '0.45rem' }}>
                        Updated {app.lastUpdated}
                      </div>
                    </button>
                  ))
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="tracker-workspace">
          {/* Left Application List */}
          <div className="stack-sm">
            {filteredApps.length === 0 ? (
              <div className="empty-state stack-sm">
                <h3>No tracked applications match</h3>
                <p className="text-secondary">
                  Adjust your status filter or explore new opportunities in Discover.
                </p>
                <div>
                  <Link to="/app/discover" className="btn btn-primary btn-sm">
                    Discover Jobs
                  </Link>
                </div>
              </div>
            ) : (
              filteredApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className={`tracker-item ${selectedApp?.id === app.id ? 'selected' : ''}`}
                  onClick={() => setSelectedId(app.id)}
                >
                  <div className="flex-between" style={{ alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{app.role}</div>
                      <div className="text-secondary" style={{ fontSize: '0.85rem', marginTop: '0.15rem' }}>
                        {app.company} · {app.location}
                      </div>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>

                  <div
                    className="flex-between"
                    style={{ marginTop: '0.75rem', fontSize: '0.76rem' }}
                  >
                    <span className="source-label">{app.source}</span>
                    <span className="font-mono text-muted">
                      {app.appliedDate ? `Applied ${app.appliedDate}` : 'Saved'} · Updated{' '}
                      {app.lastUpdated}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Right Inspector & Timeline */}
          {selectedApp && (
            <aside className="surface-paper stack-md">
              <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <span className="source-label">{selectedApp.source}</span>
                  <h2 style={{ fontSize: '1.25rem', marginTop: '0.45rem' }}>{selectedApp.role}</h2>
                  <p className="text-secondary" style={{ fontSize: '0.9rem' }}>
                    {selectedApp.company} · {selectedApp.location}
                  </p>
                </div>
                <StatusBadge status={selectedApp.status} />
              </div>

              <div className="flex-between surface-ruled" style={{ fontSize: '0.82rem', flexWrap: 'wrap' }}>
                <span className="font-mono text-muted">
                  Applied: {selectedApp.appliedDate || 'Not yet submitted'}
                </span>
                <span className="font-mono text-muted">
                  Last updated: {selectedApp.lastUpdated}
                </span>
              </div>

              {/* Interview Information */}
              {selectedApp.interviewInfo && (
                <div
                  className="surface-bordered"
                  style={{ borderLeft: '3px solid var(--ink-primary)', padding: '0.95rem 1.05rem' }}
                >
                  <div className="flex-between">
                    <span className="eyebrow">Interview Invitation</span>
                    {selectedApp.interviewInfo.status && (
                      <span
                        className={`tag ${
                          selectedApp.interviewInfo.status === 'Cancelled'
                            ? 'tag-coral'
                            : selectedApp.interviewInfo.status === 'Rescheduled'
                              ? 'tag-yellow'
                              : 'tag-sage'
                        }`}
                      >
                        {selectedApp.interviewInfo.status}
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.3rem' }}>
                    {selectedApp.interviewInfo.round}
                  </div>
                  <div className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.25rem' }}>
                    {selectedApp.interviewInfo.date} · {selectedApp.interviewInfo.time} ·{' '}
                    {selectedApp.interviewInfo.mode}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.82rem', marginTop: '0.15rem' }}>
                    With: {selectedApp.interviewInfo.interviewer}
                  </div>
                  {selectedApp.interviewInfo.meetingLink && (
                    <div style={{ marginTop: '0.45rem' }}>
                      <a
                        href={selectedApp.interviewInfo.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        Join / View Location <ExternalLinkIcon size={12} />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Status Update Control */}
              <div className="stack-xs surface-ruled">
                <label className="field-label" htmlFor="tracker-status-select">
                  Update application status
                </label>
                <div className="flex-center" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                  <select
                    id="tracker-status-select"
                    className="select"
                    style={{ flex: 1, minWidth: '170px' }}
                    value={selectedApp.status}
                    onChange={(e) => handleStatusChange(selectedApp.id, e.target.value)}
                  >
                    {APPLICATION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    className="input"
                    style={{ flex: 1.4, minWidth: '180px' }}
                    placeholder="Optional timeline note before changing status..."
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                  />
                </div>
              </div>

              {/* Chronological Timeline */}
              <div className="stack-sm surface-ruled">
                <span className="eyebrow">Application Timeline</span>
                <div className="timeline-list">
                  {[...selectedApp.timeline].reverse().map((event, idx) => (
                    <div key={`${event.date}-${idx}`} className="timeline-node">
                      <div className="flex-between">
                        <strong style={{ fontSize: '0.86rem' }}>{event.status}</strong>
                        <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                          {event.date}
                        </span>
                      </div>
                      <p className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.15rem' }}>
                        {event.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Notes */}
              <div className="stack-xs surface-ruled">
                <label className="field-label" htmlFor="tracker-notes">
                  Personal preparation notes
                </label>
                <textarea
                  id="tracker-notes"
                  className="textarea"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write interview takeaways, recruiter contacts, or topics to revise..."
                />
                <div className="flex-between" style={{ marginTop: '0.35rem', flexWrap: 'wrap' }}>
                  <div className="flex-center">
                    <Link to={`/app/jobs/${selectedApp.jobId}`} className="btn btn-ghost btn-sm">
                      Job brief
                    </Link>
                    <a
                      href={selectedApp.applicationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Original listing <ExternalLinkIcon size={13} />
                    </a>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => updateApplicationNotes(selectedApp.id, noteDraft)}
                  >
                    Save notes
                  </button>
                </div>
              </div>
            </aside>
          )}
        </div>
      )}
    </div>
  );
}
