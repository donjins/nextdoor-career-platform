import React from 'react';
import FieldGlyph from './FieldGlyph';
import ExamCard from './ExamCard';

export default function TechnicalFieldDetails({
  field,
  exams,
  attempts,
  onBack,
  onOpenExam
}) {
  const fieldExams = exams.filter((e) => e.fieldId === field.id && e.published);

  return (
    <div className="stack-lg">
      <div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onBack}
          style={{ paddingLeft: 0 }}
        >
          ← All Technical Fields
        </button>
      </div>

      <div className="surface-paper flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="stack-xs" style={{ maxWidth: '64ch' }}>
          <div className="flex-center" style={{ gap: '0.75rem' }}>
            <span className="field-glyph-wrap">
              <FieldGlyph iconKey={field.iconKey} size={22} />
            </span>
            <div>
              <span className="eyebrow">Technical Field</span>
              <h2 className="page-title" style={{ fontSize: '1.75rem' }}>
                {field.name}
              </h2>
            </div>
          </div>
          <p className="text-secondary" style={{ marginTop: '0.4rem' }}>
            {field.description}
          </p>
        </div>

        <div className="pill-row">
          <span className="tag font-mono">{field.subjects.length} subjects</span>
          <span className="tag tag-sage font-mono">{fieldExams.length} examinations</span>
        </div>
      </div>

      {/* Subject & Topic Structure */}
      <section className="stack-sm">
        <div>
          <h3 className="section-heading">Subjects &amp; covered topics</h3>
          <p className="text-muted" style={{ fontSize: '0.84rem' }}>
            Questions in {field.name} examinations are drawn randomly across these topics
          </p>
        </div>
        <div className="subject-map-grid">
          {field.subjects.map((subject) => (
            <div key={subject.id} className="subject-map-item stack-xs">
              <strong style={{ fontSize: '0.94rem' }}>{subject.name}</strong>
              <div className="pill-row">
                {subject.topics.map((topic) => (
                  <span key={topic} className="tag" style={{ background: 'var(--bg-page)' }}>
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Available Examinations */}
      <section className="stack-sm">
        <div>
          <h3 className="section-heading">Available examinations in {field.name}</h3>
          <p className="text-muted" style={{ fontSize: '0.84rem' }}>
            Open an examination to review instructions, complete camera &amp; full-screen checks,
            and begin
          </p>
        </div>

        {fieldExams.length === 0 ? (
          <div className="empty-state stack-xs">
            <h4>No published examinations yet for {field.name}</h4>
            <p className="text-secondary">
              Check back shortly or ask an administrator to publish an examination.
            </p>
          </div>
        ) : (
          <div className="two-col-even">
            {fieldExams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                pastAttempts={attempts.filter((a) => a.examId === exam.id)}
                onOpenExam={onOpenExam}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
