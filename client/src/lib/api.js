const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const error = new Error(payload?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.errors = payload?.errors || [];
    throw error;
  }

  return payload;
}

export const api = {
  getProfile: () => request('/api/profile'),
  getProjects: () => request('/api/projects'),
  sendContact: (data) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
