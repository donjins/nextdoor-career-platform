import React from 'react';

export default function ProgressBar({
  label,
  value = 0,
  max = 100,
  tone = 'ink',
  thin = false,
  rightText
}) {
  const percent = Math.max(0, Math.min(100, Math.round((value / max) * 100)));

  return (
    <div className="progress-wrap">
      {(label || rightText) && (
        <div className="progress-header">
          <span>{label}</span>
          <span className="font-mono text-muted">{rightText ?? `${percent}%`}</span>
        </div>
      )}
      <div className={`progress-track ${thin ? 'progress-track-thin' : ''}`}>
        <div
          className={`progress-fill ${tone !== 'ink' ? tone : ''}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
