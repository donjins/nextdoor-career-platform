import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { DIFFICULTY_LEVELS } from '../data/assessments';
import SearchBar from '../components/SearchBar';

export default function QuestionBank() {
  const { questions, setQuestions, technicalFields, notify } = useApp();
  const [search, setSearch] = useState('');
  const [fieldFilter, setFieldFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);

  const defaultField = technicalFields[0];
  const defaultSubject = defaultField?.subjects[0];

  const [form, setForm] = useState({
    fieldId: defaultField?.id || 'field-frontend',
    subject: defaultSubject?.name || '',
    topic: defaultSubject?.topics[0] || '',
    difficulty: 'Medium',
    stem: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0,
    explanation: ''
  });

  const activeFormField =
    technicalFields.find((f) => f.id === form.fieldId) || technicalFields[0];
  const activeFormSubjects = activeFormField?.subjects || [];
  const activeFormSubjectObj =
    activeFormSubjects.find((s) => s.name === form.subject) || activeFormSubjects[0];
  const activeFormTopics = activeFormSubjectObj?.topics || [];

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (fieldFilter !== 'All' && q.fieldId !== fieldFilter) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;
      if (search.trim()) {
        const hay = `${q.stem} ${q.subject} ${q.topic}`.toLowerCase();
        if (!hay.includes(search.toLowerCase())) return false;
      }
      return true;
    });
  }, [questions, fieldFilter, difficultyFilter, search]);

  const handleFieldChange = (newFieldId) => {
    const f = technicalFields.find((tf) => tf.id === newFieldId);
    const firstSubj = f?.subjects[0];
    setForm({
      ...form,
      fieldId: newFieldId,
      subject: firstSubj?.name || '',
      topic: firstSubj?.topics[0] || ''
    });
  };

  const handleSubjectChange = (newSubjName) => {
    const subj = activeFormSubjects.find((s) => s.name === newSubjName);
    setForm({
      ...form,
      subject: newSubjName,
      topic: subj?.topics[0] || ''
    });
  };

  const handleAddQuestion = (e) => {
    e.preventDefault();
    const created = {
      id: `q-${Date.now()}`,
      fieldId: form.fieldId,
      subject: form.subject || 'General',
      topic: form.topic || 'Core Concepts',
      difficulty: form.difficulty,
      stem: form.stem.trim(),
      options: [form.opt0.trim(), form.opt1.trim(), form.opt2.trim(), form.opt3.trim()],
      correctIndex: Number(form.correctIndex),
      explanation: form.explanation.trim()
    };
    setQuestions((prev) => [created, ...prev]);
    setShowAdd(false);
    setForm({
      ...form,
      stem: '',
      opt0: '',
      opt1: '',
      opt2: '',
      opt3: '',
      explanation: ''
    });
    notify('MCQ question added to bank');
  };

  const handleDelete = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    notify('Question removed from bank');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">MCQ Repository</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Question Bank
          </h1>
          <p className="page-subtitle">
            Manage single-best-answer MCQs grouped by technical field, subject, topic, and
            difficulty (Easy, Medium, Hard).
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          + Add MCQ Question
        </button>
      </div>

      <div className="discover-toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search question stems, subjects, or topics..."
          ariaLabel="Search question bank"
        />
        <select
          className="select"
          style={{ width: 'auto', minWidth: '200px' }}
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          aria-label="Filter by field"
        >
          <option value="All">All technical fields</option>
          {technicalFields.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <select
          className="select"
          style={{ width: 'auto', minWidth: '150px' }}
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          aria-label="Filter by difficulty"
        >
          <option value="All">All difficulties</option>
          {DIFFICULTY_LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>

      <div className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
        Showing {filtered.length} of {questions.length} MCQ questions
      </div>

      <div className="stack-sm">
        {filtered.map((q) => {
          const fieldName =
            technicalFields.find((f) => f.id === q.fieldId)?.name || 'Unassigned';
          return (
            <article key={q.id} className="surface-bordered stack-xs">
              <div className="flex-between" style={{ flexWrap: 'wrap' }}>
                <div className="pill-row">
                  <span className="tag tag-ink">{fieldName}</span>
                  <span className="tag">{q.subject}</span>
                  <span className="tag">{q.topic}</span>
                  <span
                    className={`tag ${
                      q.difficulty === 'Hard'
                        ? 'tag-coral'
                        : q.difficulty === 'Medium'
                          ? 'tag-yellow'
                          : 'tag-sage'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleDelete(q.id)}
                >
                  Delete
                </button>
              </div>
              <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>{q.stem}</div>
              <div className="two-col-even" style={{ gap: '0.45rem', marginTop: '0.3rem' }}>
                {q.options.map((opt, idx) => (
                  <div
                    key={`${q.id}-${idx}`}
                    className="tag"
                    style={{
                      justifyContent: 'flex-start',
                      background:
                        idx === q.correctIndex ? 'var(--accent-sage-soft)' : 'var(--bg-paper)',
                      color:
                        idx === q.correctIndex ? 'var(--accent-sage-ink)' : 'var(--ink-secondary)'
                    }}
                  >
                    <strong className="font-mono">{String.fromCharCode(65 + idx)}.</strong> {opt}
                  </div>
                ))}
              </div>
              <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}>
                Explanation: {q.explanation}
              </p>
            </article>
          );
        })}
      </div>

      {showAdd && (
        <div
          className="modal-backdrop"
          onClick={() => setShowAdd(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddQuestion}
          >
            <div className="flex-between">
              <span className="eyebrow">New MCQ Item</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>
                Cancel
              </button>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="qb-field">
                  Technical Field
                </label>
                <select
                  id="qb-field"
                  className="select"
                  value={form.fieldId}
                  onChange={(e) => handleFieldChange(e.target.value)}
                >
                  {technicalFields.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="qb-diff">
                  Difficulty
                </label>
                <select
                  id="qb-diff"
                  className="select"
                  value={form.difficulty}
                  onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                >
                  {DIFFICULTY_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="qb-subj">
                  Subject
                </label>
                {activeFormSubjects.length > 0 ? (
                  <select
                    id="qb-subj"
                    className="select"
                    value={form.subject}
                    onChange={(e) => handleSubjectChange(e.target.value)}
                  >
                    {activeFormSubjects.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="qb-subj"
                    className="input"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                )}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="qb-topic">
                  Topic
                </label>
                {activeFormTopics.length > 0 ? (
                  <select
                    id="qb-topic"
                    className="select"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  >
                    {activeFormTopics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="qb-topic"
                    className="input"
                    required
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  />
                )}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="qb-stem">
                Question stem
              </label>
              <textarea
                id="qb-stem"
                className="textarea"
                required
                value={form.stem}
                onChange={(e) => setForm({ ...form, stem: e.target.value })}
              />
            </div>

            <div className="two-col-even">
              {['opt0', 'opt1', 'opt2', 'opt3'].map((key, idx) => (
                <div key={key} className="field">
                  <label className="field-label" htmlFor={`qb-${key}`}>
                    Option {String.fromCharCode(65 + idx)}
                  </label>
                  <input
                    id={`qb-${key}`}
                    className="input"
                    required
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                </div>
              ))}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="qb-correct">
                Correct option
              </label>
              <select
                id="qb-correct"
                className="select"
                value={form.correctIndex}
                onChange={(e) => setForm({ ...form, correctIndex: e.target.value })}
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="qb-exp">
                Answer explanation
              </label>
              <textarea
                id="qb-exp"
                className="textarea"
                required
                value={form.explanation}
                onChange={(e) => setForm({ ...form, explanation: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Save Question
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
