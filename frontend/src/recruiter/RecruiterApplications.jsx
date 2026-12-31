import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { RECRUITER_APPLICATION_STATUSES } from '../data/recruiterData';
import SearchBar from '../components/SearchBar';
import StatusBadge from '../components/StatusBadge';

export default function RecruiterApplications() {
  const {
    activeRecruiter,
    jobs,
    applications,
    recruiterUpdateApplication,
    scheduleRecruiterInterview
  } = useApp();
  const navigate = useNavigate();

  const myJobs = useMemo(
    () => jobs.filter((j) => j.recruiterId === activeRecruiter?.id),
    [jobs, activeRecruiter?.id]
  );
  const myJobIds = useMemo(() => new Set(myJobs.map((j) => j.id)), [myJobs]);

  const companyApps = useMemo(
    () =>
      applications.filter(
        (a) => myJobIds.has(a.jobId) && a.status !== 'Saved' && a.status !== 'Withdrawn'
      ),
    [applications, myJobIds]
  );

  const [jobFilter, setJobFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(companyApps[0]?.id || null);
  const [notesDraft, setNotesDraft] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const [ivForm, setIvForm] = useState({
    roundTitle: 'Technical Architecture Round',
    scheduledDate: '2027-01-06',
    scheduledTime: '11:30 AM IST',
    interviewType: 'Online',
    meetingLinkOrVenue: 'https://meet.linearitystudio.example/room-101',
    interviewerName: activeRecruiter?.fullName || 'Hiring Manager',
    sendInvitation: true
  });

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return companyApps.filter((app) => {
      if (jobFilter !== 'All' && app.jobId !== jobFilter) return false;
      if (q) {
        const hay = `${app.candidateName || ''} ${app.role} ${(app.candidateSkills || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [companyApps, jobFilter, search]);

  const selectedApp =
    companyApps.find((a) => a.id === selectedId) || filteredApps[0] || null;

  useEffect(() => {
    if (selectedApp) {
      setNotesDraft(selectedApp.internalNotes || '');
    }
  }, [selectedApp?.id]);

  const handleStatusChange = (appId, newStatus) => {
    recruiterUpdateApplication(appId, {
      status: newStatus,
      note: statusNote
    });
    setStatusNote('');
  };

  const handleSaveNotes = () => {
    if (!selectedApp) return;
    recruiterUpdateApplication(selectedApp.id, {
      internalNotes: notesDraft
    });
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    scheduleRecruiterInterview({
      applicationId: selectedApp.id,
      ...ivForm
    });
    setShowScheduleModal(false);
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Applicant Tracking Pipeline</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Applications
          </h1>
          <p className="page-subtitle">
            Move candidates cleanly across stages, maintain internal team notes, and dispatch
            interview invitations.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/recruiter/interviews')}
        >
          View Interview Calendar
        </button>
      </div>

      <div className="discover-toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search candidate name, skill, or role..."
          ariaLabel="Search applications"
        />
        <select
          className="select"
          style={{ width: 'auto', minWidth: '220px' }}
          value={jobFilter}
          onChange={(e) => setJobFilter(e.target.value)}
          aria-label="Filter by job"
        >
          <option value="All">All company jobs ({companyApps.length})</option>
          {myJobs.map((j) => (
            <option key={j.id} value={j.id}>
              {j.title}
            </option>
          ))}
        </select>
      </div>

      {/* Kanban Pipeline */}
      <div
        className="pipeline-columns"
        style={{ gridTemplateColumns: 'repeat(6, minmax(215px, 1fr))' }}
      >
        {RECRUITER_APPLICATION_STATUSES.map((status) => {
          const columnApps = filteredApps.filter((a) => a.status === status);
          return (
            <div key={status} className="pipeline-col stack-sm">
              <div className="flex-between">
                <strong style={{ fontSize: '0.84rem' }}>{status}</strong>
                <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                  {columnApps.length}
                </span>
              </div>

              {columnApps.length === 0 ? (
                <p className="text-muted" style={{ fontSize: '0.8rem', paddingTop: '0.4rem' }}>
                  No candidates
                </p>
              ) : (
                columnApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    className={`tracker-item ${selectedApp?.id === app.id ? 'selected' : ''}`}
                    style={{ padding: '0.85rem' }}
                    onClick={() => setSelectedId(app.id)}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                      {app.candidateName || 'Candidate'}
                    </div>
                    <div className="text-secondary" style={{ fontSize: '0.79rem', marginTop: '0.15rem' }}>
                      {app.role}
                    </div>
                    <div className="pill-row" style={{ marginTop: '0.45rem' }}>
                      {(app.candidateSkills || []).slice(0, 2).map((s) => (
                        <span key={s} className="tag" style={{ fontSize: '0.7rem' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="font-mono text-muted" style={{ fontSize: '0.72rem', marginTop: '0.45rem' }}>
                      Updated {app.lastUpdated}
                    </div>
                  </button>
                ))
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Application Inspector */}
      {selectedApp && (
        <section className="surface-paper stack-md">
          <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div>
              <span className="eyebrow">{selectedApp.role}</span>
              <h2 style={{ fontSize: '1.35rem', marginTop: '0.2rem' }}>
                {selectedApp.candidateName || 'Candidate'}
              </h2>
              <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
                {selectedApp.candidateHeadline || 'Software Engineer'} · Applied{' '}
                {selectedApp.appliedDate || selectedApp.lastUpdated}
              </p>
            </div>
            <div className="flex-center" style={{ flexWrap: 'wrap' }}>
              <StatusBadge status={selectedApp.status} />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setShowScheduleModal(true)}
              >
                Schedule Interview
              </button>
            </div>
          </div>

          <div className="two-col-even" style={{ alignItems: 'start' }}>
            <div className="stack-md">
              <div className="stack-xs">
                <label className="field-label" htmlFor="rec-status-sel">
                  Move pipeline stage
                </label>
                <div className="flex-center" style={{ flexWrap: 'wrap' }}>
                  <select
                    id="rec-status-sel"
                    className="select"
                    style={{ flex: 1, minWidth: '170px' }}
                    value={selectedApp.status}
                    onChange={(e) => handleStatusChange(selectedApp.id, e.target.value)}
                  >
                    {RECRUITER_APPLICATION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    className="input"
                    style={{ flex: 1.4, minWidth: '180px' }}
                    placeholder="Optional stage note..."
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                  />
                </div>
              </div>

              <div className="stack-xs">
                <label className="field-label" htmlFor="rec-internal-notes">
                  Internal hiring team notes (private to recruiters)
                </label>
                <textarea
                  id="rec-internal-notes"
                  className="textarea"
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Record screening impressions, portfolio strengths, or follow-up questions..."
                />
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleSaveNotes}
                  >
                    Save Internal Notes
                  </button>
                </div>
              </div>
            </div>

            <div className="stack-sm">
              <span className="eyebrow">Status History</span>
              <div className="timeline-list">
                {[...(selectedApp.timeline || [])].reverse().map((ev, idx) => (
                  <div key={`${ev.date}-${idx}`} className="timeline-node">
                    <div className="flex-between">
                      <strong style={{ fontSize: '0.86rem' }}>{ev.status}</strong>
                      <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                        {ev.date}
                      </span>
                    </div>
                    <p className="text-secondary" style={{ fontSize: '0.84rem' }}>
                      {ev.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {showScheduleModal && selectedApp && (
        <div
          className="modal-backdrop"
          onClick={() => setShowScheduleModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleScheduleSubmit}
          >
            <div className="flex-between">
              <span className="eyebrow">Schedule Interview</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowScheduleModal(false)}
              >
                Cancel
              </button>
            </div>
            <h2 style={{ fontSize: '1.25rem' }}>
              {selectedApp.candidateName} — {selectedApp.role}
            </h2>

            <div className="field">
              <label className="field-label" htmlFor="iv-round">
                Interview round
              </label>
              <input
                id="iv-round"
                className="input"
                required
                value={ivForm.roundTitle}
                onChange={(e) => setIvForm({ ...ivForm, roundTitle: e.target.value })}
              />
            </div>

            <div className="three-col-grid">
              <div className="field">
                <label className="field-label" htmlFor="iv-date">
                  Date
                </label>
                <input
                  id="iv-date"
                  type="date"
                  className="input"
                  required
                  value={ivForm.scheduledDate}
                  onChange={(e) => setIvForm({ ...ivForm, scheduledDate: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="iv-time">
                  Time
                </label>
                <input
                  id="iv-time"
                  className="input"
                  required
                  value={ivForm.scheduledTime}
                  onChange={(e) => setIvForm({ ...ivForm, scheduledTime: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="iv-type">
                  Type
                </label>
                <select
                  id="iv-type"
                  className="select"
                  value={ivForm.interviewType}
                  onChange={(e) => setIvForm({ ...ivForm, interviewType: e.target.value })}
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="iv-link">
                {ivForm.interviewType === 'Online' ? 'Meeting link' : 'Offline venue'}
              </label>
              <input
                id="iv-link"
                className="input"
                required
                value={ivForm.meetingLinkOrVenue}
                onChange={(e) => setIvForm({ ...ivForm, meetingLinkOrVenue: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="iv-host">
                Interviewer
              </label>
              <input
                id="iv-host"
                className="input"
                required
                value={ivForm.interviewerName}
                onChange={(e) => setIvForm({ ...ivForm, interviewerName: e.target.value })}
              />
            </div>

            <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={ivForm.sendInvitation}
                onChange={(e) => setIvForm({ ...ivForm, sendInvitation: e.target.checked })}
              />
              <span>Send interview invitation notification to candidate immediately</span>
            </label>

            <button type="submit" className="btn btn-primary">
              Confirm &amp; Schedule Interview
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
