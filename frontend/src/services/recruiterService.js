import { apiRequest, USE_MOCK_DATA } from './api';

export async function fetchRecruiterDashboard() {
  if (USE_MOCK_DATA) return null;
  return apiRequest('/recruiter/dashboard');
}

export async function registerRecruiterAccount(payload) {
  if (USE_MOCK_DATA) return payload;
  return apiRequest('/auth/register/recruiter', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function createRecruiterJobApi(payload) {
  if (USE_MOCK_DATA) return payload;
  return apiRequest('/recruiter/jobs', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function updateRecruiterJobApi(jobId, payload) {
  if (USE_MOCK_DATA) return payload;
  return apiRequest(`/recruiter/jobs/${jobId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
}

export async function deleteRecruiterDraftApi(jobId) {
  if (USE_MOCK_DATA) return null;
  return apiRequest(`/recruiter/jobs/${jobId}`, {
    method: 'DELETE'
  });
}

export async function scheduleInterviewApi(payload) {
  if (USE_MOCK_DATA) return payload;
  return apiRequest('/interviews', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function updateInterviewApi(interviewId, payload) {
  if (USE_MOCK_DATA) return payload;
  return apiRequest(`/interviews/${interviewId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
}
