import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ExamResults from '../components/exam/ExamResults';

export default function Results() {
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const { attempts, questions, technicalFields, learningResources } = useApp();

  const initialAttempt = attempts.find((a) => a.id === attemptId) || attempts[0] || null;
  const [selectedFieldFilter, setSelectedFieldFilter] = useState(
    initialAttempt?.fieldId || 'all'
  );

  const fieldsWithAttempts = useMemo(() => {
    const ids = Array.from(new Set(attempts.map((a) => a.fieldId)));
    return ids.map((fid) => {
      const f = technicalFields.find((tf) => tf.id === fid);
      const matching = attempts.filter((a) => a.fieldId === fid);
      return {
        fieldId: fid,
        fieldName: f?.name || matching[0]?.fieldName || fid,
        count: matching.length
      };
    });
  }, [attempts, technicalFields]);

  const filteredAttempts = useMemo(() => {
    if (selectedFieldFilter === 'all') return attempts;
    return attempts.filter((a) => a.fieldId === selectedFieldFilter);
  }, [attempts, selectedFieldFilter]);

  const activeAttempt =
    (attemptId ? attempts.find((a) => a.id === attemptId) : null) ||
    filteredAttempts[0] ||
    attempts[0] ||
    null;

  if (!activeAttempt) {
    return (
      <div className="empty-state stack-sm">
        <h2>No examination results yet</h2>
        <p className="text-secondary">
          Select a technical field and complete an MCQ examination to inspect your subject, topic,
          and difficulty performance.
        </p>
        <div>
          <Link to="/app/assessments" className="btn btn-primary">
            Choose a Technical Field
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">{activeAttempt.fieldName} · Separate Field Report</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            {activeAttempt.examTitle}
          </h1>
          <p className="page-subtitle">
            Completed on {activeAttempt.completedAt} · Results are maintained independently per
            technical field.
          </p>
        </div>

        <div className="flex-center" style={{ flexWrap: 'wrap' }}>
          <select
            className="select"
            aria-label="Switch examination attempt"
            value={activeAttempt.id}
            onChange={(e) => navigate(`/app/results/${e.target.value}`)}
          >
            {filteredAttempts.map((att) => (
              <option key={att.id} value={att.id}>
                [{att.fieldName}] {att.completedAt} — {att.examTitle} (
                {att.resultsReleased ? `${att.percentage}%` : 'Pending'})
              </option>
            ))}
          </select>
          <Link
            to={`/app/assessments?field=${activeAttempt.fieldId}`}
            className="btn btn-secondary"
          >
            Field Exams
          </Link>
        </div>
      </div>

      {/* Field Selector Pills (Keeps every field strictly independent) */}
      <div className="pill-row">
        <button
          type="button"
          className={`filter-pill ${selectedFieldFilter === 'all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedFieldFilter('all');
            if (attempts[0]) navigate(`/app/results/${attempts[0].id}`);
          }}
        >
          All Fields ({attempts.length})
        </button>
        {fieldsWithAttempts.map((item) => (
          <button
            key={item.fieldId}
            type="button"
            className={`filter-pill ${selectedFieldFilter === item.fieldId ? 'active' : ''}`}
            onClick={() => {
              setSelectedFieldFilter(item.fieldId);
              const firstInField = attempts.find((a) => a.fieldId === item.fieldId);
              if (firstInField) navigate(`/app/results/${firstInField.id}`);
            }}
          >
            {item.fieldName} ({item.count})
          </button>
        ))}
      </div>

      <ExamResults
        attempt={activeAttempt}
        questions={questions}
        learningResources={learningResources}
      />

      {/* History Within Selected Field */}
      <section className="stack-sm">
        <h2 className="section-heading">
          Attempt history{' '}
          {selectedFieldFilter !== 'all' ? `in ${activeAttempt.fieldName}` : '(grouped by field)'}
        </h2>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Examination</th>
                <th>Date</th>
                <th>Score</th>
                <th>Correct / Wrong / Blank</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttempts.map((att) => (
                <tr
                  key={att.id}
                  style={att.id === activeAttempt.id ? { background: 'var(--bg-paper)' } : undefined}
                >
                  <td>
                    <span className="tag">{att.fieldName}</span>
                  </td>
                  <td>
                    <Link to={`/app/results/${att.id}`} style={{ fontWeight: 600 }}>
                      {att.examTitle}
                    </Link>
                  </td>
                  <td className="font-mono">{att.completedAt}</td>
                  <td className="font-mono">
                    {att.resultsReleased ? `${att.totalScore}/${att.maxScore} (${att.percentage}%)` : 'Held'}
                  </td>
                  <td className="font-mono">
                    {att.resultsReleased
                      ? `${att.correctCount} / ${att.incorrectCount} / ${att.unansweredCount}`
                      : '—'}
                  </td>
                  <td>
                    {!att.resultsReleased ? (
                      <span className="tag tag-yellow">Pending release</span>
                    ) : (
                      <span
                        className={`tag ${
                          att.percentage >= att.passingPercentage ? 'tag-sage' : 'tag-orange'
                        }`}
                      >
                        {att.percentage >= att.passingPercentage ? 'Passed' : 'Needs review'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
