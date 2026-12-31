import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

const EMPTY_EXAM_FORM = {
  id: null,
  fieldId: 'field-frontend',
  title: '',
  description: '',
  totalQuestions: 6,
  easyCount: 2,
  mediumCount: 2,
  hardCount: 2,
  durationMinutes: 20,
  marksPerQuestion: 2,
  negativeMarking: 0.5,
  passingPercentage: 65,
  releaseResultsImmediately: true,
  scheduleEnabled: false,
  startDate: '',
  endDate: '',
  windowLabel: 'Available anytime',
  requireFullscreen: true,
  requireCamera: true,
  maxWarnings: 3,
  trackTabSwitch: true,
  trackWindowBlur: true
};

export default function ExamManagement() {
  const {
    technicalFields,
    exams,
    setExams,
    questions,
    attempts,
    toggleAttemptRelease,
    notify
  } = useApp();

  const [activeTab, setActiveTab] = useState('exams');
  const [fieldFilter, setFieldFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_EXAM_FORM);
  const [formError, setFormError] = useState('');
  const [inspectAttempt, setInspectAttempt] = useState(null);

  const filteredExams = useMemo(() => {
    if (fieldFilter === 'All') return exams;
    return exams.filter((e) => e.fieldId === fieldFilter);
  }, [exams, fieldFilter]);

  const filteredAttempts = useMemo(() => {
    if (fieldFilter === 'All') return attempts;
    return attempts.filter((a) => a.fieldId === fieldFilter);
  }, [attempts, fieldFilter]);

  const poolStatsForFormField = useMemo(() => {
    const fieldQuestions = questions.filter((q) => q.fieldId === form.fieldId);
    return {
      total: fieldQuestions.length,
      Easy: fieldQuestions.filter((q) => q.difficulty === 'Easy').length,
      Medium: fieldQuestions.filter((q) => q.difficulty === 'Medium').length,
      Hard: fieldQuestions.filter((q) => q.difficulty === 'Hard').length
    };
  }, [questions, form.fieldId]);

  const openCreateModal = () => {
    setForm({
      ...EMPTY_EXAM_FORM,
      fieldId: fieldFilter !== 'All' ? fieldFilter : technicalFields[0]?.id || 'field-frontend'
    });
    setFormError('');
    setShowModal(true);
  };

  const openEditModal = (exam) => {
    setForm({
      id: exam.id,
      fieldId: exam.fieldId,
      title: exam.title,
      description: exam.description,
      totalQuestions: exam.totalQuestions,
      easyCount: exam.difficultyDistribution?.Easy ?? 0,
      mediumCount: exam.difficultyDistribution?.Medium ?? 0,
      hardCount: exam.difficultyDistribution?.Hard ?? 0,
      durationMinutes: exam.durationMinutes,
      marksPerQuestion: exam.marksPerQuestion,
      negativeMarking: exam.negativeMarking,
      passingPercentage: exam.passingPercentage,
      releaseResultsImmediately: exam.releaseResultsImmediately,
      scheduleEnabled: Boolean(exam.schedule?.enabled),
      startDate: exam.schedule?.startDate || '',
      endDate: exam.schedule?.endDate || '',
      windowLabel: exam.schedule?.windowLabel || 'Available anytime',
      requireFullscreen: Boolean(exam.monitoring?.requireFullscreen),
      requireCamera: Boolean(exam.monitoring?.requireCamera),
      maxWarnings: exam.monitoring?.maxWarnings ?? 3,
      trackTabSwitch: Boolean(exam.monitoring?.trackTabSwitch),
      trackWindowBlur: Boolean(exam.monitoring?.trackWindowBlur)
    });
    setFormError('');
    setShowModal(true);
  };

  const togglePublish = (id) => {
    setExams((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, published: !ex.published } : ex))
    );
    notify('Examination publishing status updated');
  };

  const handleSaveExam = (e) => {
    e.preventDefault();
    const total = Number(form.totalQuestions);
    const easy = Number(form.easyCount);
    const med = Number(form.mediumCount);
    const hard = Number(form.hardCount);

    if (easy + med + hard !== total) {
      setFormError(
        `Question distribution (${easy} Easy + ${med} Medium + ${hard} Hard = ${easy + med + hard}) must equal Total Questions (${total}).`
      );
      return;
    }

    const payload = {
      id: form.id || `exam-${Date.now()}`,
      fieldId: form.fieldId,
      title: form.title.trim(),
      description: form.description.trim() || 'Role-based MCQ technical examination.',
      totalQuestions: total,
      difficultyDistribution: { Easy: easy, Medium: med, Hard: hard },
      durationMinutes: Number(form.durationMinutes),
      marksPerQuestion: Number(form.marksPerQuestion),
      negativeMarking: Number(form.negativeMarking || 0),
      passingPercentage: Number(form.passingPercentage),
      published: true,
      releaseResultsImmediately: Boolean(form.releaseResultsImmediately),
      schedule: {
        enabled: Boolean(form.scheduleEnabled),
        startDate: form.startDate,
        endDate: form.endDate,
        windowLabel:
          form.scheduleEnabled && form.startDate && form.endDate
            ? `${form.startDate} to ${form.endDate}`
            : form.windowLabel || 'Available anytime'
      },
      monitoring: {
        requireFullscreen: Boolean(form.requireFullscreen),
        requireCamera: Boolean(form.requireCamera),
        maxWarnings: Number(form.maxWarnings || 3),
        trackTabSwitch: Boolean(form.trackTabSwitch),
        trackWindowBlur: Boolean(form.trackWindowBlur)
      },
      instructions: [
        `Randomly draws ${total} MCQs (${easy} Easy, ${med} Medium, ${hard} Hard) from the selected technical field.`,
        `${form.marksPerQuestion} mark(s) per correct answer${
          Number(form.negativeMarking) > 0
            ? `, -${form.negativeMarking} negative marking for incorrect responses.`
            : ', no negative marking.'
        }`,
        'Answers save automatically upon selection.'
      ]
    };

    if (form.id) {
      setExams((prev) => prev.map((ex) => (ex.id === form.id ? payload : ex)));
      notify('Examination configuration updated');
    } else {
      setExams((prev) => [payload, ...prev]);
      notify('New examination created and published');
    }
    setShowModal(false);
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Examination &amp; Monitoring Control</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Examination Management
          </h1>
          <p className="page-subtitle">
            Configure role-based examinations, difficulty distributions, marking rules, schedules,
            monitoring policies, and candidate result releases.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={openCreateModal}>
          + Create Examination
        </button>
      </div>

      <div className="flex-between" style={{ flexWrap: 'wrap' }}>
        <div className="tab-strip" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exams'}
            className={`tab-btn ${activeTab === 'exams' ? 'active' : ''}`}
            onClick={() => setActiveTab('exams')}
          >
            Examinations ({exams.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'results'}
            className={`tab-btn ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
          >
            Candidate Results ({attempts.length})
          </button>
        </div>

        <select
          className="select"
          style={{ width: 'auto', minWidth: '210px' }}
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          aria-label="Filter by technical field"
        >
          <option value="All">All technical fields</option>
          {technicalFields.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      {activeTab === 'exams' ? (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Examination &amp; Field</th>
                <th>Difficulty Mix</th>
                <th>Timing &amp; Marks</th>
                <th>Proctoring &amp; Release</th>
                <th>Schedule</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExams.map((ex) => {
                const field = technicalFields.find((f) => f.id === ex.fieldId);
                const dist = ex.difficultyDistribution || { Easy: 0, Medium: 0, Hard: 0 };
                return (
                  <tr key={ex.id}>
                    <td>
                      <strong>{ex.title}</strong>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        {field?.name || 'Unknown Field'}
                      </div>
                    </td>
                    <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                      {ex.totalQuestions} Qs ({dist.Easy}E / {dist.Medium}M / {dist.Hard}H)
                    </td>
                    <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                      {ex.durationMinutes}m · +{ex.marksPerQuestion}
                      {ex.negativeMarking > 0 ? ` / -${ex.negativeMarking}` : ''}
                    </td>
                    <td style={{ fontSize: '0.8rem' }}>
                      <div>
                        {ex.monitoring?.requireCamera ? 'Camera + ' : ''}
                        {ex.monitoring?.requireFullscreen ? 'Fullscreen' : 'Standard'} ·{' '}
                        {ex.monitoring?.maxWarnings || 3} warn
                      </div>
                      <div className="text-muted">
                        {ex.releaseResultsImmediately ? 'Immediate results' : 'Manual release'}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.8rem' }}>{ex.schedule?.windowLabel || 'Anytime'}</td>
                    <td>
                      <span className={`tag ${ex.published ? 'tag-sage' : 'tag-yellow'}`}>
                        {ex.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div className="flex-center">
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => openEditModal(ex)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => togglePublish(ex.id)}
                        >
                          {ex.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Technical Field</th>
                <th>Examination</th>
                <th>Score</th>
                <th>Monitoring</th>
                <th>Release</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttempts.map((att) => (
                <tr key={att.id}>
                  <td>
                    <strong>{att.candidateName || 'Aarav Menon'}</strong>
                    <div className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                      {att.completedAt}
                    </div>
                  </td>
                  <td>
                    <span className="tag">{att.fieldName}</span>
                  </td>
                  <td>{att.examTitle}</td>
                  <td className="font-mono">
                    {att.totalScore}/{att.maxScore} ({att.percentage}%)
                  </td>
                  <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                    {att.monitoringSummary?.warningCount || 0} /{' '}
                    {att.monitoringSummary?.maxWarnings || 3} notices
                  </td>
                  <td>
                    <span className={`tag ${att.resultsReleased ? 'tag-sage' : 'tag-yellow'}`}>
                      {att.resultsReleased ? 'Released' : 'Held'}
                    </span>
                  </td>
                  <td>
                    <div className="flex-center">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => toggleAttemptRelease(att.id)}
                      >
                        {att.resultsReleased ? 'Hold' : 'Release'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setInspectAttempt(att)}
                      >
                        Log
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Examination Modal */}
      {showModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            style={{ maxWidth: '720px' }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveExam}
          >
            <div className="flex-between">
              <span className="eyebrow">
                {form.id ? 'Edit Examination Configuration' : 'Create Technical Examination'}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="ex-field">
                  Technical Field
                </label>
                <select
                  id="ex-field"
                  className="select"
                  value={form.fieldId}
                  onChange={(e) => setForm({ ...form, fieldId: e.target.value })}
                >
                  {technicalFields.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} {!f.active ? '(Inactive)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="ex-title">
                  Examination title
                </label>
                <input
                  id="ex-title"
                  className="input"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="ex-desc">
                Description
              </label>
              <textarea
                id="ex-desc"
                className="textarea"
                style={{ minHeight: '64px' }}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            {/* Question Distribution */}
            <div className="surface-paper stack-sm">
              <div className="flex-between" style={{ flexWrap: 'wrap' }}>
                <span className="eyebrow">Question Distribution (must equal Total)</span>
                <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                  Pool available: {poolStatsForFormField.Easy}E / {poolStatsForFormField.Medium}M /{' '}
                  {poolStatsForFormField.Hard}H
                </span>
              </div>
              <div className="tracker-overview-strip" style={{ marginBottom: 0 }}>
                <div className="field">
                  <label className="field-label" htmlFor="ex-total">
                    Total Qs
                  </label>
                  <input
                    id="ex-total"
                    type="number"
                    min={1}
                    className="input font-mono"
                    value={form.totalQuestions}
                    onChange={(e) => setForm({ ...form, totalQuestions: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="ex-easy">
                    Easy
                  </label>
                  <input
                    id="ex-easy"
                    type="number"
                    min={0}
                    className="input font-mono"
                    value={form.easyCount}
                    onChange={(e) => setForm({ ...form, easyCount: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="ex-med">
                    Medium
                  </label>
                  <input
                    id="ex-med"
                    type="number"
                    min={0}
                    className="input font-mono"
                    value={form.mediumCount}
                    onChange={(e) => setForm({ ...form, mediumCount: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="ex-hard">
                    Hard
                  </label>
                  <input
                    id="ex-hard"
                    type="number"
                    min={0}
                    className="input font-mono"
                    value={form.hardCount}
                    onChange={(e) => setForm({ ...form, hardCount: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Duration, Marks & Result Release */}
            <div className="tracker-overview-strip" style={{ marginBottom: 0 }}>
              <div className="field">
                <label className="field-label" htmlFor="ex-dur">
                  Duration (min)
                </label>
                <input
                  id="ex-dur"
                  type="number"
                  min={5}
                  className="input font-mono"
                  value={form.durationMinutes}
                  onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="ex-marks">
                  Marks / Q
                </label>
                <input
                  id="ex-marks"
                  type="number"
                  step="0.5"
                  min={0.5}
                  className="input font-mono"
                  value={form.marksPerQuestion}
                  onChange={(e) => setForm({ ...form, marksPerQuestion: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="ex-neg">
                  Negative Mark
                </label>
                <input
                  id="ex-neg"
                  type="number"
                  step="0.25"
                  min={0}
                  className="input font-mono"
                  value={form.negativeMarking}
                  onChange={(e) => setForm({ ...form, negativeMarking: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="ex-pass">
                  Pass %
                </label>
                <input
                  id="ex-pass"
                  type="number"
                  min={30}
                  max={100}
                  className="input font-mono"
                  value={form.passingPercentage}
                  onChange={(e) => setForm({ ...form, passingPercentage: e.target.value })}
                />
              </div>
            </div>

            {/* Monitoring & Proctoring Rules */}
            <div className="surface-bordered stack-sm">
              <span className="eyebrow">Monitoring &amp; Schedule Settings</span>
              <div className="two-col-even" style={{ gap: '0.75rem' }}>
                <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.requireFullscreen}
                    onChange={(e) =>
                      setForm({ ...form, requireFullscreen: e.target.checked })
                    }
                  />
                  <span>Require full-screen mode</span>
                </label>
                <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.requireCamera}
                    onChange={(e) => setForm({ ...form, requireCamera: e.target.checked })}
                  />
                  <span>Require camera preview check</span>
                </label>
                <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.trackTabSwitch}
                    onChange={(e) => setForm({ ...form, trackTabSwitch: e.target.checked })}
                  />
                  <span>Record tab visibility switches</span>
                </label>
                <label className="flex-center" style={{ fontSize: '0.86rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.trackWindowBlur}
                    onChange={(e) => setForm({ ...form, trackWindowBlur: e.target.checked })}
                  />
                  <span>Record window focus loss</span>
                </label>
              </div>

              <div className="three-col-grid" style={{ marginTop: '0.4rem' }}>
                <div className="field">
                  <label className="field-label" htmlFor="ex-warn">
                    Allowed warnings
                  </label>
                  <input
                    id="ex-warn"
                    type="number"
                    min={1}
                    max={10}
                    className="input font-mono"
                    value={form.maxWarnings}
                    onChange={(e) => setForm({ ...form, maxWarnings: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="ex-release">
                    Result release
                  </label>
                  <select
                    id="ex-release"
                    className="select"
                    value={form.releaseResultsImmediately ? 'immediate' : 'manual'}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        releaseResultsImmediately: e.target.value === 'immediate'
                      })
                    }
                  >
                    <option value="immediate">Immediate after submit</option>
                    <option value="manual">Hold until Admin releases</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="ex-sched">
                    Schedule window
                  </label>
                  <input
                    id="ex-sched"
                    className="input"
                    value={form.windowLabel}
                    onChange={(e) => setForm({ ...form, windowLabel: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {formError && (
              <div className="warning-banner" role="alert">
                <span>{formError}</span>
              </div>
            )}

            <div className="flex-between">
              <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                Questions are sampled randomly per attempt from {form.fieldId.replace('field-', '')}.
              </span>
              <button type="submit" className="btn btn-primary">
                {form.id ? 'Save Changes' : 'Publish Examination'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Attempt Monitoring Log Inspector Modal */}
      {inspectAttempt && (
        <div
          className="modal-backdrop"
          onClick={() => setInspectAttempt(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex-between">
              <span className="eyebrow">Candidate Attempt &amp; Monitoring Log</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setInspectAttempt(null)}
              >
                Close
              </button>
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem' }}>{inspectAttempt.examTitle}</h2>
              <p className="text-secondary">
                {inspectAttempt.candidateName || 'Aarav Menon'} · {inspectAttempt.fieldName} ·{' '}
                {inspectAttempt.totalScore}/{inspectAttempt.maxScore} ({inspectAttempt.percentage}%)
              </p>
            </div>
            <div className="surface-paper stack-xs">
              <span className="eyebrow">Recorded Browser Events</span>
              {inspectAttempt.monitoringSummary?.events?.length > 0 ? (
                <ul className="stack-xs" style={{ fontSize: '0.84rem' }}>
                  {inspectAttempt.monitoringSummary.events.map((ev, idx) => (
                    <li key={`${ev.timestamp}-${idx}`}>
                      <span className="font-mono text-muted">[{ev.timestamp}]</span> {ev.label}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                  No browser monitoring events recorded during this attempt.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
