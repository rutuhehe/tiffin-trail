import { USE_MOCK, request } from './api';
import { mockDb } from './mockDb';
import { normalizeResult } from './optimizationService';

// List rows: { id, created_at, tiffin_count, collector_count, naive_time, optimized_time, saved_min, saved_percent }
export const getRuns = () => (USE_MOCK ? mockDb.runs.list() : request('/runs'));

// Full detail has the same shape as the POST /api/optimize response.
export async function getRunDetails(id) {
  return normalizeResult(await (USE_MOCK ? mockDb.runs.get(id) : request(`/runs/${id}`)));
}
