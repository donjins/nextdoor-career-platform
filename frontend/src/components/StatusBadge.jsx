import React from 'react';

const STATUS_CLASS_MAP = {
  Saved: 'status-saved',
  Applied: 'status-applied',
  'Under Review': 'status-under-review',
  Shortlisted: 'status-shortlisted',
  'Interview Scheduled': 'status-interview-scheduled',
  Selected: 'status-selected',
  Rejected: 'status-rejected',
  Withdrawn: 'status-withdrawn'
};

export default function StatusBadge({ status }) {
  const cls = STATUS_CLASS_MAP[status] || 'status-saved';
  return (
    <span className={`status-badge ${cls}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
