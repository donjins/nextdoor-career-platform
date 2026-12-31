import React, { useEffect } from 'react';

export default function ExamTimer({ secondsLeft, onTick, onExpire }) {
  useEffect(() => {
    const id = window.setInterval(() => {
      onTick((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [onTick, onExpire]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const isUrgent = secondsLeft <= 120;

  return (
    <div
      className={`tag font-mono ${isUrgent ? 'tag-coral' : 'tag-yellow'}`}
      style={{ padding: '0.4rem 0.78rem', fontSize: '0.88rem', fontWeight: 600 }}
      aria-live="off"
    >
      Time Remaining: {String(mins).padStart(2, '0')}:{secs}
    </div>
  );
}
