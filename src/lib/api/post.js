import { apiFetch } from "./client";

export const getAllPosts = (type) =>
  apiFetch(`/posts${type ? `?type=${encodeURIComponent(type)}` : ''}`, { auth: false });

export const getPostById = (id) => apiFetch(`/posts/${id}`, { auth: false });

export const getPostsByAuthor = (email) =>
  apiFetch(`/posts/author/${encodeURIComponent(email)}`);

export const addPost = (payload) => apiFetch('/posts', { method: 'POST', body: payload });

export const updatePost = (id, payload) =>
  apiFetch(`/posts/${id}`, { method: 'PATCH', body: payload });

export const deletePost = (id) => apiFetch(`/posts/${id}`, { method: 'DELETE' });