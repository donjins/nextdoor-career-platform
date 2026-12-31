import React from 'react';
import FieldGlyph from './FieldGlyph';
import { ArrowRightIcon } from '../Icons';

export default function TechnicalFieldList({
  fields,
  exams,
  attempts,
  preferredFields = [],
  onSelectField
}) {
  return (
    <div className="field-grid">
      {fields.map((field) => {
        const fieldExams = exams.filter((e) => e.fieldId === field.id && e.published);
        const fieldAttempts = attempts.filter((a) => a.fieldId === field.id && a.resultsReleased);
        const latestFieldScore = fieldAttempts[0]?.percentage;
        const isPreferred = preferredFields.includes(field.name);

        return (
          <button
            key={field.id}
            type="button"
            className={`field-tile accent-${field.accent || 'sage'}`}
            onClick={() => onSelectField(field)}
          >
            <div className="stack-sm">
              <div className="flex-between">
                <span className="field-glyph-wrap">
                  <FieldGlyph iconKey={field.iconKey} size={20} />
                </span>
                <div className="pill-row">
                  {isPreferred && <span className="tag tag-sage">Preferred</span>}
                  {latestFieldScore !== undefined && (
                    <span className="tag tag-yellow font-mono">Last: {latestFieldScore}%</span>
                  )}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>{field.name}</h2>
                <p className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.25rem' }}>
                  {field.tagline}
                </p>
              </div>

              <div className="pill-row">
                {field.subjects.slice(0, 4).map((subj) => (
                  <span key={subj.id} className="tag">
                    {subj.name}
                  </span>
                ))}
                {field.subjects.length > 4 && (
                  <span className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                    +{field.subjects.length - 4} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex-between surface-ruled" style={{ paddingTop: '0.85rem', width: '100%' }}>
              <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                {field.subjects.length} subjects · {fieldExams.length} exam
                {fieldExams.length === 1 ? '' : 's'}
              </span>
              <span className="flex-center" style={{ fontWeight: 600, fontSize: '0.84rem' }}>
                Select <ArrowRightIcon size={14} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
