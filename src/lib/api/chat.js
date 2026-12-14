import { apiFetch } from "./client";

export const getContacts = () => apiFetch("/chat/contacts");

export const getMessages = (email) =>
  apiFetch(`/messages/${encodeURIComponent(email)}`);

export const sendMessage = (to, text) =>
  apiFetch("/messages", { method: "POST", body: { to, text } });

export const markRead = (email) =>
  apiFetch(`/messages/${encodeURIComponent(email)}/read`, { method: "PATCH" });

export const getConnections = () => apiFetch("/connections");

export const sendConnection = (toEmail) =>
  apiFetch("/connections", { method: "POST", body: { toEmail } });

export const answerConnection = (id, status) =>
  apiFetch(`/connections/${id}`, { method: "PATCH", body: { status } });