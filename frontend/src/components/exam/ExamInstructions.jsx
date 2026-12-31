import React, { useState } from 'react';

export default function ExamInstructions({ field, exam, onBack, onProceedToSetup }) {
  const [consentChecked, setConsentChecked] = useState(false);
  const dist = exam.difficultyDistribution || { Easy: 0, Medium: 0, Hard: 0 };

  return (
    <div className="stack-lg">
      <div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onBack}
          style={{ paddingLeft: 0 }}
        >
          ← Back to {field.name}
        </button>
      </div>

      <div className="two-col-even" style={{ alignItems: 'start' }}>
        <section className="surface-bordered stack-md">
          <div>
            <span className="eyebrow">{field.name} · Examination Briefing</span>
            <h2 className="page-title" style={{ fontSize: '1.65rem', marginTop: '0.3rem' }}>
              {exam.title}
            </h2>
            <p className="text-secondary" style={{ marginTop: '0.5rem' }}>
              {exam.description}
            </p>
          </div>

          <div className="surface-paper stack-xs">
            <span className="eyebrow">Examination Format &amp; Rules</span>
            <ul className="stack-xs" style={{ paddingLeft: '1.15rem', listStyle: 'disc' }}>
              {exam.instructions.map((line) => (
                <li key={line} className="text-secondary" style={{ fontSize: '0.88rem' }}>
                  {line}
                </li>
              ))}
              <li className="text-secondary" style={{ fontSize: '0.88rem' }}>
                Questions are randomly selected across {field.subjects.length} subjects in{' '}
                {field.name}.
              </li>
              <li className="text-secondary" style={{ fontSize: '0.88rem' }}>
                The exam automatically submits if the countdown timer reaches zero.
              </li>
            </ul>
          </div>

          <div className="surface-paper stack-xs" style={{ borderLeft: '3px solid var(--ink-primary)' }}>
            <span className="eyebrow">Monitoring &amp; Camera Privacy Disclosure</span>
            <p className="text-secondary" style={{ fontSize: '0.86rem' }}>
              During this session, Nextdoor monitors browser events such as{' '}
              <strong>tab visibility changes, window focus loss, full-screen exits</strong>, and{' '}
              <strong>camera permission/stream status</strong> (up to{' '}
              <strong>{exam.monitoring?.maxWarnings || 3}</strong> warnings allowed).
            </p>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Camera usage is strictly limited to live preview and permission status—no video
              recording or image capture is performed. Browser monitoring records session events
              for fairness review; it cannot guarantee prevention of external devices or system
              shortcuts, and a single event never automatically flags misconduct.
            </p>
          </div>
        </section>

        <aside className="surface-paper stack-md">
          <h3 className="section-heading">Configuration Summary</h3>
          <div className="stack-xs" style={{ fontSize: '0.88rem' }}>
            <div className="flex-between">
              <span className="text-secondary">Format</span>
              <strong>MCQ Only</strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Total questions</span>
              <strong className="font-mono">{exam.totalQuestions}</strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Difficulty mix</span>
              <strong className="font-mono">
                {dist.Easy} Easy · {dist.Medium} Med · {dist.Hard} Hard
              </strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Duration</span>
              <strong className="font-mono">{exam.durationMinutes} minutes</strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Marks per question</span>
              <strong className="font-mono">+{exam.marksPerQuestion}</strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Negative marking</span>
              <strong className="font-mono">
                {exam.negativeMarking > 0 ? `-${exam.negativeMarking}` : 'None'}
              </strong>
            </div>
            <div className="flex-between">
              <span className="text-secondary">Result release</span>
              <strong>
                {exam.releaseResultsImmediately ? 'Immediate after submit' : 'Released by Admin'}
              </strong>
            </div>
          </div>

          <label
            className="flex-center surface-bordered"
            style={{
              alignItems: 'flex-start',
              gap: '0.65rem',
              padding: '0.85rem',
              cursor: 'pointer',
              fontSize: '0.84rem'
            }}
          >
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              style={{ marginTop: '0.2rem' }}
            />
            <span>
              I have read the examination instructions and consent to browser event monitoring
              {exam.monitoring?.requireCamera
                ? ' and live camera preview status checking'
                : ''}
              .
            </span>
          </label>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            disabled={!consentChecked}
            onClick={onProceedToSetup}
            style={{ width: '100%', opacity: consentChecked ? 1 : 0.55 }}
          >
            Continue to System &amp; Camera Checks
          </button>
        </aside>
      </div>
    </div>
  );
}
