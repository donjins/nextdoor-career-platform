import React, { useState, useEffect, useRef, useCallback } from 'react';
import ExamTimer from './ExamTimer';
import CameraPreview from './CameraPreview';
import ExamWarnings from './ExamWarnings';
import QuestionNavigation from './QuestionNavigation';
import ProgressBar from '../ProgressBar';

export default function ExamInterface({
  field,
  exam,
  examQuestions,
  initialCameraStream,
  initialCameraStatus,
  onSubmitAttempt
}) {
  const draftKey = `nextdoor_draft_exam_${exam.id}`;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    try {
      const raw = window.localStorage.getItem(draftKey);
      return raw ? JSON.parse(raw).answers || {} : {};
    } catch {
      return {};
    }
  });
  const [markedForReview, setMarkedForReview] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [lastSavedText, setLastSavedText] = useState('Auto-save ready');
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  // Camera & Monitoring State
  const [cameraStatus, setCameraStatus] = useState(initialCameraStatus || 'idle');
  const [isFullscreen, setIsFullscreen] = useState(
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );
  const [events, setEvents] = useState([]);
  const [activeWarning, setActiveWarning] = useState(null);

  const submittedRef = useRef(false);
  const answersRef = useRef(selectedAnswers);
  const eventsRef = useRef(events);
  const secondsLeftRef = useRef(secondsLeft);

  answersRef.current = selectedAnswers;
  eventsRef.current = events;
  secondsLeftRef.current = secondsLeft;

  const maxWarnings = Number(exam.monitoring?.maxWarnings || 3);

  const recordMonitoringEvent = useCallback(
    (type, label) => {
      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      const newEvent = { type, label, timestamp };
      setEvents((prev) => {
        const next = [...prev, newEvent];
        return next;
      });
      setActiveWarning(newEvent);
    },
    []
  );

  // Auto-save answers to localStorage whenever selectedAnswers changes
  useEffect(() => {
    try {
      window.localStorage.setItem(
        draftKey,
        JSON.stringify({ answers: selectedAnswers, updatedAt: Date.now() })
      );
      const timeStr = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setLastSavedText(`Saved automatically at ${timeStr}`);
    } catch {
      setLastSavedText('Saved in session');
    }
  }, [selectedAnswers, draftKey]);

  // Cleanup camera stream & draft on finish
  const finalizeSubmission = useCallback(
    (autoReason = null) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      if (initialCameraStream) {
        initialCameraStream.getTracks().forEach((track) => track.stop());
      }
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      try {
        window.localStorage.removeItem(draftKey);
      } catch {
        // ignore storage errors
      }

      const totalSeconds = exam.durationMinutes * 60;
      const usedMinutes = Math.max(
        1,
        Math.round((totalSeconds - secondsLeftRef.current) / 60)
      );

      onSubmitAttempt({
        exam,
        field,
        examQuestions,
        selectedAnswers: answersRef.current,
        durationUsedMinutes: usedMinutes,
        monitoringSummary: {
          warningCount: eventsRef.current.length,
          maxWarnings,
          autoSubmittedReason: autoReason,
          cameraStatus:
            cameraStatus === 'active'
              ? 'Verified (Preview Active)'
              : cameraStatus === 'lost'
                ? 'Stream Interrupted During Session'
                : 'Not Required',
          events: eventsRef.current
        }
      });
    },
    [
      initialCameraStream,
      draftKey,
      exam,
      field,
      examQuestions,
      maxWarnings,
      cameraStatus,
      onSubmitAttempt
    ]
  );

  // Browser-level event listeners: tab visibility, window focus loss, fullscreen exit, camera track loss
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && exam.monitoring?.trackTabSwitch) {
        recordMonitoringEvent(
          'tab_hidden',
          'Browser tab switched or hidden during examination.'
        );
      }
    };

    const handleBlur = () => {
      if (exam.monitoring?.trackWindowBlur) {
        recordMonitoringEvent(
          'window_blur',
          'Examination window lost focus.'
        );
      }
    };

    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (!active && exam.monitoring?.requireFullscreen && !submittedRef.current) {
        recordMonitoringEvent(
          'fullscreen_exit',
          'Exited browser full-screen mode.'
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    let videoTrack = null;
    const handleTrackEnded = () => {
      setCameraStatus('lost');
      recordMonitoringEvent(
        'camera_lost',
        'Camera preview stream stopped or permission was revoked.'
      );
    };

    if (initialCameraStream) {
      videoTrack = initialCameraStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.addEventListener('ended', handleTrackEnded);
      }
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      if (videoTrack) {
        videoTrack.removeEventListener('ended', handleTrackEnded);
      }
    };
  }, [exam.monitoring, initialCameraStream, recordMonitoringEvent]);

  const handleReturnFullscreen = () => {
    if (document.documentElement?.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const currentQ = examQuestions[currentIndex];
  const answeredCount = examQuestions.filter((q) => selectedAnswers[q.id] !== undefined).length;
  const progressPct = examQuestions.length
    ? Math.round((answeredCount / examQuestions.length) * 100)
    : 0;

  const toggleReviewMark = (qid) => {
    setMarkedForReview((prev) =>
      prev.includes(qid) ? prev.filter((id) => id !== qid) : [...prev, qid]
    );
  };

  const clearAnswer = (qid) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[qid];
      return next;
    });
  };

  return (
    <div className="exam-fullscreen-shell">
      <header className="exam-topbar">
        <div>
          <span className="eyebrow">{field.name} · Examination Mode</span>
          <div style={{ fontWeight: 600, fontSize: '1.02rem' }}>{exam.title}</div>
        </div>

        <div className="flex-center" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
          <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
            {lastSavedText}
          </span>
          <span
            className={`tag font-mono ${events.length > 0 ? 'tag-orange' : 'tag-sage'}`}
          >
            Notices: {events.length}/{maxWarnings}
          </span>
          <ExamTimer
            secondsLeft={secondsLeft}
            onTick={setSecondsLeft}
            onExpire={() => finalizeSubmission('Time expired')}
          />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowConfirmSubmit(true)}
          >
            Submit Examination
          </button>
        </div>
      </header>

      <div className="exam-workspace">
        <div className="stack-md">
          <ExamWarnings
            activeWarning={activeWarning}
            warningCount={events.length}
            maxWarnings={maxWarnings}
            isFullscreen={isFullscreen}
            requireFullscreen={Boolean(exam.monitoring?.requireFullscreen)}
            onReturnFullscreen={handleReturnFullscreen}
            onDismissWarning={() => setActiveWarning(null)}
          />

          <ProgressBar
            label={`Question ${currentIndex + 1} of ${examQuestions.length}`}
            rightText={`${answeredCount} answered (${progressPct}%)`}
            value={progressPct}
            tone="sage"
          />

          {currentQ && (
            <section className="assessment-runner stack-lg">
              <div className="flex-between" style={{ flexWrap: 'wrap' }}>
                <div className="pill-row">
                  <span className="tag">{currentQ.subject}</span>
                  <span className="tag">{currentQ.topic}</span>
                  <span
                    className={`tag ${
                      currentQ.difficulty === 'Hard'
                        ? 'tag-coral'
                        : currentQ.difficulty === 'Medium'
                          ? 'tag-yellow'
                          : 'tag-sage'
                    }`}
                  >
                    {currentQ.difficulty}
                  </span>
                </div>

                <button
                  type="button"
                  className={`filter-pill ${markedForReview.includes(currentQ.id) ? 'active' : ''}`}
                  onClick={() => toggleReviewMark(currentQ.id)}
                >
                  {markedForReview.includes(currentQ.id)
                    ? 'Marked for Review'
                    : 'Mark for Review'}
                </button>
              </div>

              <h1 style={{ fontSize: '1.22rem', lineHeight: 1.45 }}>
                Q{currentIndex + 1}. {currentQ.stem}
              </h1>

              <div className="stack-sm">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQ.id] === idx;
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={`${currentQ.id}-${letter}`}
                      type="button"
                      className={`mcq-option ${isSelected ? 'selected' : ''}`}
                      onClick={() =>
                        setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))
                      }
                    >
                      <span className="mcq-letter">{letter}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex-between surface-ruled" style={{ flexWrap: 'wrap' }}>
                <div className="flex-center">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  >
                    Previous
                  </button>
                  {selectedAnswers[currentQ.id] !== undefined && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => clearAnswer(currentQ.id)}
                    >
                      Clear selection
                    </button>
                  )}
                </div>

                <div className="flex-center">
                  {currentIndex < examQuestions.length - 1 ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))
                      }
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-orange"
                      onClick={() => setShowConfirmSubmit(true)}
                    >
                      Review &amp; Submit
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>

        <aside className="exam-side-rail">
          <CameraPreview
            stream={initialCameraStream}
            status={cameraStatus}
            required={Boolean(exam.monitoring?.requireCamera)}
            compact
          />

          <QuestionNavigation
            questions={examQuestions}
            currentIndex={currentIndex}
            selectedAnswers={selectedAnswers}
            markedForReview={markedForReview}
            onSelectIndex={setCurrentIndex}
          />

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => setShowConfirmSubmit(true)}
          >
            Submit Examination
          </button>
        </aside>
      </div>

      {showConfirmSubmit && (
        <div
          className="modal-backdrop"
          onClick={() => setShowConfirmSubmit(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <span className="eyebrow">Confirm Submission</span>
            <h2 style={{ fontSize: '1.35rem' }}>Ready to submit {exam.title}?</h2>
            <div className="surface-paper stack-xs" style={{ fontSize: '0.9rem' }}>
              <div className="flex-between">
                <span>Answered questions</span>
                <strong className="font-mono">{answeredCount}</strong>
              </div>
              <div className="flex-between">
                <span>Unanswered questions</span>
                <strong className="font-mono">{examQuestions.length - answeredCount}</strong>
              </div>
              <div className="flex-between">
                <span>Marked for review</span>
                <strong className="font-mono">{markedForReview.length}</strong>
              </div>
            </div>
            <p className="text-secondary" style={{ fontSize: '0.86rem' }}>
              {exam.releaseResultsImmediately
                ? 'Your detailed score, subject breakdown, and topic analysis will appear immediately.'
                : 'Your submission will be recorded and released once reviewed by the administrator.'}
            </p>
            <div className="flex-between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowConfirmSubmit(false)}
              >
                Continue Exam
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => finalizeSubmission(null)}
              >
                Confirm &amp; Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
