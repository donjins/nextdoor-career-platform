import React from 'react';

export default function QuestionNavigation({
  questions,
  currentIndex,
  selectedAnswers,
  markedForReview,
  onSelectIndex
}) {
  const answeredCount = questions.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const markedCount = markedForReview.length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="surface-paper stack-md">
      <div className="flex-between">
        <span className="eyebrow">Question Palette</span>
        <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <div className="question-dots" aria-label="Question navigator">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = selectedAnswers[q.id] !== undefined;
          const isMarked = markedForReview.includes(q.id);
          return (
            <button
              key={q.id}
              type="button"
              className={`q-dot ${isCurrent ? 'current' : ''} ${
                isMarked ? 'flagged' : isAnswered ? 'answered' : 'unanswered'
              }`}
              onClick={() => onSelectIndex(idx)}
              aria-label={`Question ${idx + 1}${isAnswered ? ' answered' : ' unanswered'}${
                isMarked ? ', marked for review' : ''
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="stack-xs surface-ruled" style={{ fontSize: '0.82rem' }}>
        <div className="flex-between">
          <span className="flex-center">
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                background: 'var(--accent-sage-soft)',
                border: '1px solid var(--accent-sage)'
              }}
            />
            Answered
          </span>
          <strong className="font-mono">{answeredCount}</strong>
        </div>
        <div className="flex-between">
          <span className="flex-center">
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                background: 'var(--bg-page)',
                border: '1px solid var(--border-medium)'
              }}
            />
            Unanswered
          </span>
          <strong className="font-mono">{unansweredCount}</strong>
        </div>
        <div className="flex-between">
          <span className="flex-center">
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                background: 'var(--accent-orange-soft)',
                border: '1px solid var(--accent-orange)'
              }}
            />
            Marked for review
          </span>
          <strong className="font-mono">{markedCount}</strong>
        </div>
      </div>
    </div>
  );
}
