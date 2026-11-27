import { USE_MOCK, request } from './api';
import { mockDb } from './mockDb';

// `blocked` may arrive as true/false or 0/1; the UI always uses a real boolean.
const normalizeEdge = (edge) => ({ ...edge, blocked: Boolean(edge.blocked) });

// ----- locations -----
export const getLocations = () => (USE_MOCK ? mockDb.locations.list() : request('/locations'));
export const addLocation = (payload) =>
  USE_MOCK ? mockDb.locations.create(payload) : request('/locations', { method: 'POST', body: payload });
export const updateLocation = (id, payload) =>
  USE_MOCK ? mockDb.locations.update(id, payload) : request(`/locations/${id}`, { method: 'PUT', body: payload });
export const deleteLocation = (id) =>
  USE_MOCK ? mockDb.locations.remove(id) : request(`/locations/${id}`, { method: 'DELETE' });

// ----- connections (edges) -----
export const getEdges = async () => {
  const edges = await (USE_MOCK ? mockDb.edges.list() : request('/edges'));
  return edges.map(normalizeEdge);
};
export const addEdge = async (payload) =>
  normalizeEdge(await (USE_MOCK ? mockDb.edges.create(payload) : request('/edges', { method: 'POST', body: payload })));
export const updateEdge = async (id, payload) =>
  normalizeEdge(
    await (USE_MOCK ? mockDb.edges.update(id, payload) : request(`/edges/${id}`, { method: 'PUT', body: payload })),
  );
export const setEdgeBlocked = (id, blocked) => updateEdge(id, { blocked });
export const deleteEdge = (id) =>
  USE_MOCK ? mockDb.edges.remove(id) : request(`/edges/${id}`, { method: 'DELETE' });
