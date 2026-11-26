import { USE_MOCK, request } from './api';
import { mockDb } from './mockDb';

export const getCollectors = () => (USE_MOCK ? mockDb.collectors.list() : request('/collectors'));
export const addCollector = (payload) =>
  USE_MOCK ? mockDb.collectors.create(payload) : request('/collectors', { method: 'POST', body: payload });
export const updateCollector = (id, payload) =>
  USE_MOCK ? mockDb.collectors.update(id, payload) : request(`/collectors/${id}`, { method: 'PUT', body: payload });
export const deleteCollector = (id) =>
  USE_MOCK ? mockDb.collectors.remove(id) : request(`/collectors/${id}`, { method: 'DELETE' });
