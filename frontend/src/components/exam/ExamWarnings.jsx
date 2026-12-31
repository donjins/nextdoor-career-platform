import React from 'react';

export default function ExamWarnings({
  activeWarning,
  warningCount,
  maxWarnings,
  isFullscreen,
  requireFullscreen,
  onReturnFullscreen,
  onDismissWarning
}) {
  return (
    <div className="stack-xs">
      {requireFullscreen && !isFullscreen && (
        <div className="warning-banner" role="alert">
          <span>
            You exited full-screen mode. Please return to full-screen to continue smoothly.
          </span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onReturnFullscreen}
          >
            Return to Full-Screen
          </button>
        </div>
      )}

      {activeWarning && (
        <div className="warning-banner" role="alert">
          <div>
            <strong>
              Monitoring Notice ({warningCount}/{maxWarnings}):
            </strong>{' '}
            {activeWarning.label} ({activeWarning.timestamp})
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onDismissWarning}
          >
            Acknowledge
          </button>
        </div>
      )}
    </div>
  );
}
