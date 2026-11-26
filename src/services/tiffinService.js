import { USE_MOCK, request } from './api';
import { mockDb } from './mockDb';

export const getTiffins = () => (USE_MOCK ? mockDb.tiffins.list() : request('/tiffins'));
export const addTiffin = (payload) =>
  USE_MOCK ? mockDb.tiffins.create(payload) : request('/tiffins', { method: 'POST', body: payload });
export const updateTiffin = (id, payload) =>
  USE_MOCK ? mockDb.tiffins.update(id, payload) : request(`/tiffins/${id}`, { method: 'PUT', body: payload });
export const deleteTiffin = (id) =>
  USE_MOCK ? mockDb.tiffins.remove(id) : request(`/tiffins/${id}`, { method: 'DELETE' });
