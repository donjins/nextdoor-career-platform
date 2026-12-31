import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

export default function RecruiterInterviews() {
  const {
    activeRecruiter,
    jobs,
    applications,
    recruiterInterviews,
    scheduleRecruiterInterview,
    updateRecruiterInterview
  } = useApp();

  const myJobs = useMemo(
    () => jobs.filter((j) => j.recruiterId === activeRecruiter?.id),
    [jobs, activeRecruiter?.id]
  );
  const myJobIds = useMemo(() => new Set(myJobs.map((j) => j.id)), [myJobs]);
  const myApps = useMemo(
    () =>
      applications.filter(
        (a) => myJobIds.has(a.jobId) && a.status !== 'Saved' && a.status !== 'Withdrawn' && a.status !== 'Rejected'
      ),
    [applications, myJobIds]
  );
  const myInterviews = useMemo(
    () => recruiterInterviews.filter((i) => i.recruiterId === activeRecruiter?.id),
    [recruiterInterviews, activeRecruiter?.id]
  );

  const [showNew, setShowNew] = useState(false);
  const [rescheduleItem, setRescheduleItem] = useState(null);
  const [feedbackItem, setFeedbackItem] = useState(null);
  const [feedbackDraft, setFeedbackDraft] = useState('');

  const [form, setForm] = useState({
    applicationId: myApps[0]?.id || '',
    roundTitle: 'Technical Pairing Round',
    scheduledDate: '2027-01-08',
    scheduledTime: '03:00 PM IST',
    interviewType: 'Online',
    meetingLinkOrVenue: 'https://meet.linearitystudio.example/room-202',
    interviewerName: activeRecruiter?.fullName || 'Hiring Lead',
    sendInvitation: true
  });

  const handleScheduleNew = (e) => {
    e.preventDefault();
    if (!form.applicationId) return;
    scheduleRecruiterInterview(form);
    setShowNew(false);
  };

  const handleRescheduleSave = (e) => {
    e.preventDefault();
    if (!rescheduleItem) return;
    updateRecruiterInterview(rescheduleItem.id, {
      scheduledDate: rescheduleItem.scheduledDate,
      scheduledTime: rescheduleItem.scheduledTime,
      interviewType: rescheduleItem.interviewType,
      meetingLinkOrVenue: rescheduleItem.meetingLinkOrVenue,
      status: 'Rescheduled'
    });
    setRescheduleItem(null);
  };

  const handleSaveFeedback = (e) => {
    e.preventDefault();
    if (!feedbackItem) return;
    updateRecruiterInterview(feedbackItem.id, {
      feedback: feedbackDraft,
      status: 'Completed'
    });
    setFeedbackItem(null);
  };

  const statusTagClass = (status) => {
    if (status === 'Completed' || status === 'Scheduled') return 'tag-sage';
    if (status === 'Rescheduled') return 'tag-yellow';
    return 'tag-coral';
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Interview Coordination</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Interviews
          </h1>
          <p className="page-subtitle">
            Schedule online or offline rounds, dispatch invitations to candidates, reschedule or
            cancel slots, and record structured feedback.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          disabled={myApps.length === 0}
          onClick={() => {
            setForm((prev) => ({ ...prev, applicationId: myApps[0]?.id || '' }));
            setShowNew(true);
          }}
        >
          + Schedule Interview
        </button>
      </div>

      {myInterviews.length === 0 ? (
        <div className="empty-state stack-sm">
          <h3>No interviews scheduled yet</h3>
          <p className="text-secondary">
            Schedule an interview with an active applicant to sync invitations to their workspace.
          </p>
        </div>
      ) : (
        <div className="stack-md">
          {myInterviews.map((iv) => (
            <article key={iv.id} className="surface-bordered stack-sm">
              <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div>
                  <div className="pill-row" style={{ marginBottom: '0.35rem' }}>
                    <span className={`tag ${statusTagClass(iv.status)}`}>{iv.status}</span>
                    <span className="tag">{iv.interviewType}</span>
                    {iv.invitationSent && <span className="tag tag-yellow">Invitation sent</span>}
                  </div>
                  <h2 style={{ fontSize: '1.15rem' }}>
                    {iv.candidateName} · {iv.roundTitle}
                  </h2>
                  <div className="text-secondary" style={{ fontSize: '0.88rem', marginTop: '0.15rem' }}>
                    Role: <strong>{iv.jobTitle}</strong> · Interviewer: {iv.interviewerName}
                  </div>
                </div>

                <div className="font-mono text-muted" style={{ fontSize: '0.82rem' }}>
                  {iv.scheduledDate} · {iv.scheduledTime}
                </div>
              </div>

              <div className="surface-paper flex-between" style={{ padding: '0.75rem 0.95rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>{iv.interviewType === 'Online' ? 'Meeting link:' : 'Venue:'}</strong>{' '}
                  {iv.meetingLinkOrVenue}
                </span>
                <div className="flex-center">
                  {iv.status !== 'Cancelled' && (
                    <>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setRescheduleItem({ ...iv })}
                      >
                        Reschedule
                      </button>
                      <button
                        type="button"
                        className="btn btn-sage btn-sm"
                        onClick={() => {
                          setFeedbackItem(iv);
                          setFeedbackDraft(iv.feedback || '');
                        }}
                      >
                        {iv.feedback ? 'Edit Feedback' : 'Record Feedback'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ color: 'var(--accent-coral-ink)' }}
                        onClick={() => updateRecruiterInterview(iv.id, { status: 'Cancelled' })}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {iv.feedback && (
                <div style={{ fontSize: '0.86rem' }} className="text-secondary">
                  <strong>Interview feedback:</strong> {iv.feedback}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Schedule Modal */}
      {showNew && (
        <div className="modal-backdrop" onClick={() => setShowNew(false)} role="dialog" aria-modal="true">
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleScheduleNew}
          >
            <div className="flex-between">
              <span className="eyebrow">New Interview Invitation</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowNew(false)}>
                Cancel
              </button>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-iv-app">
                Candidate &amp; Role
              </label>
              <select
                id="new-iv-app"
                className="select"
                value={form.applicationId}
                onChange={(e) => setForm({ ...form, applicationId: e.target.value })}
              >
                {myApps.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.candidateName || 'Candidate'} — {app.role} ({app.status})
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-iv-round">
                Round title
              </label>
              <input
                id="new-iv-round"
                className="input"
                required
                value={form.roundTitle}
                onChange={(e) => setForm({ ...form, roundTitle: e.target.value })}
              />
            </div>

            <div className="three-col-grid">
              <div className="field">
                <label className="field-label" htmlFor="new-iv-date">
                  Date
                </label>
                <input
                  id="new-iv-date"
                  type="date"
                  className="input"
                  required
                  value={form.scheduledDate}
                  onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="new-iv-time">
                  Time
                </label>
                <input
                  id="new-iv-time"
                  className="input"
                  required
                  value={form.scheduledTime}
                  onChange={(e) => setForm({ ...form, scheduledTime: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="new-iv-type">
                  Type
                </label>
                <select
                  id="new-iv-type"
                  className="select"
                  value={form.interviewType}
                  onChange={(e) => setForm({ ...form, interviewType: e.target.value })}
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-iv-link">
                {form.interviewType === 'Online' ? 'Meeting link' : 'Offline venue'}
              </label>
              <input
                id="new-iv-link"
                className="input"
                required
                value={form.meetingLinkOrVenue}
                onChange={(e) => setForm({ ...form, meetingLinkOrVenue: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-iv-host">
                Interviewer
              </label>
              <input
                id="new-iv-host"
                className="input"
                required
                value={form.interviewerName}
                onChange={(e) => setForm({ ...form, interviewerName: e.target.value })}
              />
            </div>

            <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.sendInvitation}
                onChange={(e) => setForm({ ...form, sendInvitation: e.target.checked })}
              />
              <span>Send interview invitation to candidate</span>
            </label>

            <button type="submit" className="btn btn-primary">
              Schedule &amp; Send Invitation
            </button>
          </form>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleItem && (
        <div
          className="modal-backdrop"
          onClick={() => setRescheduleItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleRescheduleSave}
          >
            <div className="flex-between">
              <span className="eyebrow">Reschedule Interview</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setRescheduleItem(null)}
              >
                Cancel
              </button>
            </div>
            <h2 style={{ fontSize: '1.2rem' }}>{rescheduleItem.candidateName}</h2>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rs-date">
                  New date
                </label>
                <input
                  id="rs-date"
                  type="date"
                  className="input"
                  required
                  value={rescheduleItem.scheduledDate}
                  onChange={(e) =>
                    setRescheduleItem({ ...rescheduleItem, scheduledDate: e.target.value })
                  }
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rs-time">
                  New time
                </label>
                <input
                  id="rs-time"
                  className="input"
                  required
                  value={rescheduleItem.scheduledTime}
                  onChange={(e) =>
                    setRescheduleItem({ ...rescheduleItem, scheduledTime: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="rs-link">
                Meeting link or venue
              </label>
              <input
                id="rs-link"
                className="input"
                required
                value={rescheduleItem.meetingLinkOrVenue}
                onChange={(e) =>
                  setRescheduleItem({ ...rescheduleItem, meetingLinkOrVenue: e.target.value })
                }
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Save Reschedule &amp; Notify Candidate
            </button>
          </form>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackItem && (
        <div
          className="modal-backdrop"
          onClick={() => setFeedbackItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveFeedback}
          >
            <div className="flex-between">
              <span className="eyebrow">Interview Evaluation</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setFeedbackItem(null)}
              >
                Cancel
              </button>
            </div>
            <h2 style={{ fontSize: '1.2rem' }}>
              {feedbackItem.candidateName} — {feedbackItem.roundTitle}
            </h2>
            <div className="field">
              <label className="field-label" htmlFor="iv-fb">
                Structured interview feedback
              </label>
              <textarea
                id="iv-fb"
                className="textarea"
                required
                placeholder="Summarize technical reasoning, communication clarity, and next-round recommendation..."
                value={feedbackDraft}
                onChange={(e) => setFeedbackDraft(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Save Feedback &amp; Mark Completed
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
