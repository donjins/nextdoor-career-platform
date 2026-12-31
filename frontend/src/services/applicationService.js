import { apiRequest, USE_MOCK_DATA } from './api';

export const PIPELINE_GROUPS = [
  {
    id: 'exploring',
    label: 'Saved & Applied',
    statuses: ['Saved', 'Applied']
  },
  {
    id: 'review',
    label: 'Review & Shortlist',
    statuses: ['Under Review', 'Shortlisted']
  },
  {
    id: 'interview',
    label: 'Interviews',
    statuses: ['Interview Scheduled']
  },
  {
    id: 'outcomes',
    label: 'Outcomes',
    statuses: ['Selected', 'Rejected', 'Withdrawn']
  }
];

export async function fetchApplications(filters = {}, localApplications = []) {
  if (!USE_MOCK_DATA) {
    const params = new URLSearchParams(filters);
    return apiRequest(`/applications?${params.toString()}`);
  }

  const query = (filters.search || '').trim().toLowerCase();
  return localApplications.filter((app) => {
    if (filters.status && filters.status !== 'All' && app.status !== filters.status) {
      return false;
    }
    if (query) {
      const text = `${app.role} ${app.company} ${app.location} ${app.source} ${app.notes || ''}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });
}

export function createApplicationStatusUpdate(app, newStatus, customNote = '') {
  const today = new Date().toISOString().slice(0, 10);
  const note = customNote.trim() || `Moved status to ${newStatus}.`;
  return {
    ...app,
    status: newStatus,
    appliedDate: app.appliedDate || (newStatus !== 'Saved' ? today : ''),
    lastUpdated: today,
    timeline: [
      ...app.timeline,
      {
        date: today,
        status: newStatus,
        note
      }
    ]
  };
}
