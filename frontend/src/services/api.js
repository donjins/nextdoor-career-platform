/**
 * NEXTDOOR API Client Layer
 * -------------------------
 * Configured to work seamlessly with local mock data during frontend development
 * and ready to connect to a Python FastAPI backend by setting VITE_API_URL
 * and flipping USE_MOCK_DATA to false.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export const USE_MOCK_DATA = true;

export async function apiRequest(endpoint, options = {}) {
  const token = window.localStorage.getItem('nextdoor_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API request failed (${response.status})`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
