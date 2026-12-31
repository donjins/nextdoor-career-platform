import React from 'react';
import { Link } from 'react-router-dom';

export default function ExamCard({ exam, pastAttempts = [], onOpenExam }) {
  const dist = exam.difficultyDistribution || { Easy: 0, Medium: 0, Hard: 0 };
  const total = Math.max(1, exam.totalQuestions || dist.Easy + dist.Medium + dist.Hard);
  const easyPct = Math.round((dist.Easy / total) * 100);
  const medPct = Math.round((dist.Medium / total) * 100);
  const hardPct = Math.max(0, 100 - easyPct - medPct);

  const latestAttempt = pastAttempts[0] || null;

  return (
    <article className="surface-bordered stack-md">
      <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div className="pill-row">
          <span className="tag tag-ink font-mono">{exam.totalQuestions} MCQs</span>
          <span className="tag font-mono">{exam.durationMinutes} mins</span>
          {exam.monitoring?.requireCamera ? (
            <span className="tag tag-orange">Camera + Full-screen check</span>
          ) : (
            <span className="tag">Full-screen check</span>
          )}
        </div>
        <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
          {exam.schedule?.windowLabel || 'Available anytime'}
        </span>
      </div>

      <div>
        <h3 style={{ fontSize: '1.16rem' }}>{exam.title}</h3>
        <p className="text-secondary" style={{ fontSize: '0.88rem', marginTop: '0.4rem' }}>
          {exam.description}
        </p>
      </div>

      {/* Difficulty Mix */}
      <div className="stack-xs">
        <div className="flex-between" style={{ fontSize: '0.78rem' }}>
          <span className="eyebrow">Question Difficulty Mix</span>
          <span className="font-mono text-secondary">
            Easy {dist.Easy} · Medium {dist.Medium} · Hard {dist.Hard}
          </span>
        </div>
        <div className="difficulty-mix-bar" aria-label="Difficulty distribution">
          {easyPct > 0 && (
            <span style={{ width: `${easyPct}%`, background: 'var(--accent-sage)' }} />
          )}
          {medPct > 0 && (
            <span style={{ width: `${medPct}%`, background: 'var(--accent-yellow)' }} />
          )}
          {hardPct > 0 && (
            <span style={{ width: `${hardPct}%`, background: 'var(--accent-coral)' }} />
          )}
        </div>
      </div>

      <div className="pill-row">
        <span className="tag">+{exam.marksPerQuestion} mark / correct</span>
        <span className="tag">
          {exam.negativeMarking > 0 ? `-${exam.negativeMarking} negative` : 'No negative marking'}
        </span>
        <span className="tag">Pass: {exam.passingPercentage}%</span>
      </div>

      <div className="flex-between surface-ruled" style={{ flexWrap: 'wrap' }}>
        <div className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
          {latestAttempt
            ? latestAttempt.resultsReleased
              ? `${pastAttempts.length} attempt${pastAttempts.length > 1 ? 's' : ''} · Latest: ${latestAttempt.percentage}%`
              : `${pastAttempts.length} attempt · Pending release`
            : 'No attempts yet'}
        </div>
        <div className="flex-center">
          {latestAttempt && (
            <Link to={`/app/results/${latestAttempt.id}`} className="btn btn-ghost btn-sm">
              View Result
            </Link>
          )}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenExam(exam)}
          >
            Exam Details &amp; Start
          </button>
        </div>
      </div>
    </article>
  );
}
