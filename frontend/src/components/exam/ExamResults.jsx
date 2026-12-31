import React from 'react';
import { Link } from 'react-router-dom';
import TopicPerformance from './TopicPerformance';

export default function ExamResults({ attempt, questions = [], learningResources = [] }) {
  if (!attempt) return null;

  if (!attempt.resultsReleased) {
    return (
      <section className="surface-paper stack-md">
        <div className="flex-between" style={{ flexWrap: 'wrap' }}>
          <span className="tag tag-yellow">Submission Recorded · Pending Release</span>
          <span className="font-mono text-muted" style={{ fontSize: '0.8rem' }}>
            Completed {attempt.completedAt} · {attempt.durationUsedMinutes} mins
          </span>
        </div>
        <h2 style={{ fontSize: '1.35rem' }}>{attempt.examTitle}</h2>
        <p className="text-secondary">
          This {attempt.fieldName} examination is configured for scheduled/admin result release.
          Once released by the administrator, your score, subject breakdown, and recommended topics
          will appear here automatically.
        </p>
        <div className="flex-center">
          <Link to="/app/assessments" className="btn btn-secondary">
            Explore Other Technical Fields
          </Link>
        </div>
      </section>
    );
  }

  const passed = attempt.percentage >= attempt.passingPercentage;
  const strongAreas = (attempt.topicBreakdown || []).filter((t) => t.accuracy >= 75);
  const weakAreas = (attempt.topicBreakdown || []).filter((t) => t.accuracy < 75);

  const recommendedLearning = learningResources.filter(
    (res) =>
      res.field === attempt.fieldName ||
      weakAreas.some(
        (w) =>
          res.topic.toLowerCase().includes(w.topic.toLowerCase()) ||
          res.subject?.toLowerCase() === w.subject?.toLowerCase()
      )
  );

  const reviewQuestions = (attempt.questionSnapshot || [])
    .map((qid) => questions.find((q) => q.id === qid))
    .filter(Boolean);

  return (
    <div className="stack-lg">
      {/* Core Scorecard Strip */}
      <section className="pulse-strip">
        <div className="pulse-cell">
          <span className="eyebrow">Total Score</span>
          <div className="pulse-value tabular">
            {attempt.totalScore} / {attempt.maxScore}
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            +{attempt.marksPerQuestion} mark ·{' '}
            {attempt.negativeMarking > 0 ? `-${attempt.negativeMarking} wrong` : 'no negative'}
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Percentage</span>
          <div className="pulse-value tabular">{attempt.percentage}%</div>
          <span className={`tag ${passed ? 'tag-sage' : 'tag-orange'}`}>
            {passed ? `Meets ${attempt.passingPercentage}% pass` : `Below ${attempt.passingPercentage}%`}
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Correct / Incorrect</span>
          <div className="pulse-value tabular">
            <span style={{ color: 'var(--accent-sage-ink)' }}>{attempt.correctCount}</span>
            {' / '}
            <span style={{ color: 'var(--accent-coral-ink)' }}>{attempt.incorrectCount}</span>
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Out of {attempt.totalQuestions} MCQs
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Unanswered</span>
          <div className="pulse-value tabular">{attempt.unansweredCount}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Time used: {attempt.durationUsedMinutes} mins
          </span>
        </div>
      </section>

      {/* Subject-wise, Topic-wise & Difficulty-wise Performance */}
      <div className="two-col-even">
        <section className="surface-paper stack-md">
          <TopicPerformance
            title="Subject-wise performance"
            items={attempt.subjectBreakdown || []}
            labelKey="subject"
          />
          <div className="surface-ruled">
            <TopicPerformance
              title="Difficulty-wise performance"
              items={attempt.difficultyBreakdown || []}
              labelKey="difficulty"
            />
          </div>
        </section>

        <section className="surface-bordered stack-md">
          <TopicPerformance
            title="Topic-wise performance"
            items={attempt.topicBreakdown || []}
            labelKey="topic"
          />
        </section>
      </div>

      {/* Strong Areas, Areas Requiring Improvement & Recommended Learning Topics */}
      <div className="two-col-even">
        <section className="surface-bordered stack-sm">
          <span className="eyebrow">Strong areas</span>
          {strongAreas.length > 0 ? (
            strongAreas.map((area) => (
              <div key={area.topic} className="flex-between">
                <div>
                  <strong>{area.topic}</strong>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                    {area.subject}
                  </div>
                </div>
                <span className="tag tag-sage font-mono">{area.accuracy}%</span>
              </div>
            ))
          ) : (
            <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
              Build accuracy above 75% in core topics to highlight strong domains here.
            </p>
          )}
        </section>

        <section
          className="surface-bordered stack-sm"
          style={{ borderLeft: '3px solid var(--accent-orange)' }}
        >
          <span className="eyebrow">Areas requiring improvement &amp; recommended learning</span>
          {weakAreas.length > 0 ? (
            <>
              {weakAreas.map((area) => (
                <div key={area.topic} className="flex-between">
                  <div>
                    <strong>{area.topic}</strong>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {area.subject}
                    </div>
                  </div>
                  <span className="tag tag-coral font-mono">{area.accuracy}%</span>
                </div>
              ))}
              {recommendedLearning.length > 0 && (
                <div className="surface-ruled stack-xs">
                  <span className="eyebrow">Recommended Learning Topics</span>
                  {recommendedLearning.slice(0, 3).map((res) => (
                    <div key={res.id} style={{ fontSize: '0.86rem' }}>
                      <strong>{res.title}</strong> ·{' '}
                      <span className="text-muted">{res.duration}</span>
                    </div>
                  ))}
                </div>
              )}
              <div>
                <Link to="/app/learning" className="btn btn-primary btn-sm">
                  Open Learning Workspace
                </Link>
              </div>
            </>
          ) : (
            <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
              Strong coverage across every tested topic in {attempt.fieldName}.
            </p>
          )}
        </section>
      </div>

      {/* Monitoring Summary (Factual Log, Non-accusatory) */}
      {attempt.monitoringSummary && (
        <section className="surface-paper stack-sm">
          <div className="flex-between" style={{ flexWrap: 'wrap' }}>
            <span className="eyebrow">Session Monitoring Summary</span>
            <div className="pill-row">
              <span className="tag">Camera: {attempt.monitoringSummary.cameraStatus}</span>
              <span className="tag font-mono">
                Browser notices: {attempt.monitoringSummary.warningCount} /{' '}
                {attempt.monitoringSummary.maxWarnings}
              </span>
              {attempt.monitoringSummary.autoSubmittedReason && (
                <span className="tag tag-yellow">
                  Auto-submitted: {attempt.monitoringSummary.autoSubmittedReason}
                </span>
              )}
            </div>
          </div>
          {attempt.monitoringSummary.events?.length > 0 ? (
            <ul className="stack-xs" style={{ fontSize: '0.82rem' }}>
              {attempt.monitoringSummary.events.map((ev, idx) => (
                <li key={`${ev.timestamp}-${idx}`} className="text-secondary">
                  <span className="font-mono text-muted">[{ev.timestamp}]</span> {ev.label}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted" style={{ fontSize: '0.84rem' }}>
              No tab-switch, focus-loss, or full-screen exit events were recorded during this
              session.
            </p>
          )}
        </section>
      )}

      {/* Question-by-question Review */}
      {reviewQuestions.length > 0 && (
        <section className="stack-sm">
          <h3 className="section-heading">Question-by-question review</h3>
          <div className="stack-sm">
            {reviewQuestions.map((q, idx) => {
              const userChoice = attempt.answers?.[q.id];
              const isAnswered = userChoice !== undefined && userChoice !== null;
              const isCorrect = isAnswered && userChoice === q.correctIndex;

              return (
                <article key={q.id} className="surface-bordered stack-xs">
                  <div className="flex-between" style={{ flexWrap: 'wrap' }}>
                    <div className="pill-row">
                      <span className="tag">{q.subject}</span>
                      <span className="tag">{q.topic}</span>
                      <span className="tag">{q.difficulty}</span>
                    </div>
                    <span
                      className={`tag ${
                        !isAnswered ? 'tag-yellow' : isCorrect ? 'tag-sage' : 'tag-coral'
                      }`}
                    >
                      {!isAnswered ? 'Unanswered' : isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>
                    Q{idx + 1}. {q.stem}
                  </div>
                  <div className="text-secondary" style={{ fontSize: '0.86rem' }}>
                    Your answer:{' '}
                    <strong>{isAnswered ? q.options[userChoice] : 'Not answered'}</strong>
                    {!isCorrect && (
                      <>
                        {' · '}Correct answer: <strong>{q.options[q.correctIndex]}</strong>
                      </>
                    )}
                  </div>
                  <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
