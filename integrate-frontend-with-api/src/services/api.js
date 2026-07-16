const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:3001/api';

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`API ${res.status}: ${body}`);
    }
    return await res.json();
  } catch (err) {
    if (err.name === 'AbortError') return null;
    throw err;
  }
}

export function fetchProjects() {
  return request('/projects');
}

export function fetchProject(id) {
  return request(`/projects/${id}`);
}

export function fetchProjectTasks(projectId) {
  return request(`/projects/${projectId}/tasks`);
}

export function fetchProjectMembers(projectId) {
  return request(`/projects/${projectId}/members`);
}

export function fetchProjectProgress(projectId) {
  return request(`/projects/${projectId}/progress`);
}

export function fetchDashboardSummary() {
  return request('/dashboard/summary');
}