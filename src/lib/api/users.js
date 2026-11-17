import { apiFetch } from './client';

export const getUserByEmail = (email) =>
  apiFetch(`/users/${encodeURIComponent(email)}`);

export const getUsersByRole = (role) =>
  apiFetch(`/users?role=${encodeURIComponent(role)}`);

export const updateUser = (email, payload) =>
  apiFetch(`/users/${encodeURIComponent(email)}`, { method: 'PATCH', body: payload });