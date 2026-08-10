const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function getAllPosts(type) {
  const query = type ? `?type=${type}` : '';
  const res = await fetch(`${BASE_URL}/posts${query}`, { cache: 'no-store' });
  return res.json();
}

export async function getPostById(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`, { cache: 'no-store' });
  return res.json();
}

export async function getPostsByAuthor(email) {
  const res = await fetch(`${BASE_URL}/posts/author/${email}`, { cache: 'no-store' });
  return res.json();
}

export async function addPost(payload) {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function updatePost(id, payload) {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function deletePost(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`, { method: 'DELETE' });
  return res.json();
}