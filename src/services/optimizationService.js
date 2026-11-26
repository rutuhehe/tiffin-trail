import { USE_MOCK, request } from './api';
import { mockDb } from './mockDb';

// Makes the backend response safe to render even if optional fields are missing.
// Required by the contract: run_id, summary, routes[], warnings[] (see BACKEND_INTEGRATION.md).
export function normalizeResult(raw) {
  if (!raw) return null;
  const routes = (raw.routes ?? []).map((route) => ({
    ...route,
    tiffin_ids: route.tiffin_ids ?? [],
    tiffin_count: route.tiffin_count ?? (route.tiffin_ids ?? []).length,
    stops: [...(route.stops ?? [])]
      .map((stop) => ({ ...stop, tiffin_ids: stop.tiffin_ids ?? [] }))
      .sort((a, b) => a.stop_order - b.stop_order),
  }));

  const summary = { ...(raw.summary ?? {}) };
  const naive = summary.naive_time ?? routes.reduce((sum, r) => sum + (r.naive_time ?? 0), 0);
  const optimized = summary.optimized_time ?? routes.reduce((sum, r) => sum + (r.total_time ?? 0), 0);
  summary.naive_time = naive;
  summary.optimized_time = optimized;
  summary.saved_min = summary.saved_min ?? naive - optimized;
  summary.saved_percent = summary.saved_percent ?? (naive > 0 ? ((naive - optimized) / naive) * 100 : 0);
  summary.collectors_used = summary.collectors_used ?? routes.length;
  summary.tiffins_assigned = summary.tiffins_assigned ?? routes.reduce((sum, r) => sum + r.tiffin_count, 0);

  return { ...raw, routes, warnings: raw.warnings ?? [], summary };
}

// Runs the full pipeline on the backend. Returns the normalised result.
export async function optimizeRoutes() {
  const raw = await (USE_MOCK ? mockDb.optimize() : request('/optimize', { method: 'POST', body: {} }));
  return normalizeResult(raw);
}

// Most recent saved run, or null when there is none yet.
export async function getLatestResult() {
  if (USE_MOCK) return normalizeResult(await mockDb.runs.latest());
  const runs = await request('/runs');
  if (!runs || !runs.length) return null;
  const newest = [...runs].sort((a, b) => b.id - a.id)[0];
  return normalizeResult(await request(`/runs/${newest.id}`));
}
