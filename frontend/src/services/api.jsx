const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message ?? 'Request failed');
  }

  return response.status === 204 ? null : response.json();
}

export function getProjects() {
  return request('/projects');
}

export function getProject(projectId) {
  return request(`/projects/${projectId}`);
}

export function createProject(payload) {
  return request('/projects', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getUpdates(projectId) {
  return request(`/projects/${projectId}/updates`);
}

export function addUpdate(projectId, payload) {
  return request(`/projects/${projectId}/updates`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}