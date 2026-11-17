import { apiFetch } from './client';

export const sendRequest = (payload) =>
  apiFetch('/requests', { method: 'POST', body: payload });

export const getRequestsByStudent = (email) =>
  apiFetch(`/requests/student/${encodeURIComponent(email)}`);

export const getRequestsByRecipient = (email) =>
  apiFetch(`/requests/recipient/${encodeURIComponent(email)}`);

export const updateRequestStatus = (id, status) =>
  apiFetch(`/requests/${id}`, { method: 'PATCH', body: { status } });

export const cancelRequest = (id) => apiFetch(`/requests/${id}`, { method: 'DELETE' });