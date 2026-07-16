// In dev, CRA proxy forwards /api to the backend. Set REACT_APP_API_URL to call the backend directly.
const API_BASE = process.env.REACT_APP_API_URL || '';

export const apiUrl = (path) => `${API_BASE}${path}`;

export const apiFetch = (path, options = {}) => fetch(apiUrl(path), options);
