// Central API configuration. Every service imports from here.
//
//   VITE_USE_MOCK=true|false         -> mock services (default) or the real Express API
//   VITE_API_BASE_URL=http://...     -> where the Express API lives
//
// See BACKEND_INTEGRATION.md for the full contract.

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

// Mock mode is ON unless explicitly set to "false".
export const USE_MOCK = String(import.meta.env.VITE_USE_MOCK ?? 'true').toLowerCase() !== 'false';

export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

// Expected error body from the backend:  { "error": { "message": "...", "details": [...] } }
// Also tolerated: { "message": "..." } and { "error": "..." }.
function readErrorMessage(data, status) {
  if (data) {
    if (typeof data.error === 'string') return data.error;
    if (data.error && data.error.message) return data.error.message;
    if (data.message) return data.message;
  }
  return `Request failed (HTTP ${status}).`;
}

export async function request(path, { method = 'GET', body } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      `Cannot reach the Tiffin Trail server at ${API_BASE_URL}. Check that the backend is running, or set VITE_USE_MOCK=true.`,
    );
  }

  let data = null;
  const raw = await response.text();
  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    throw new ApiError(readErrorMessage(data, response.status), response.status, data?.error?.details ?? null);
  }
  return data;
}
