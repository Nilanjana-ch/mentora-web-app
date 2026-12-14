const BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000') + '/api';

function authHeaders() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('bearer_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    cache: 'no-store',
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(auth ? authHeaders() : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const details = data?.error?.details;
    const msg = details?.length
      ? details.map((d) => `${d.field}: ${d.message}`).join('\n')
      : (data?.error?.message || `Request failed (${res.status})`);
    const err = new Error(msg);
    err.status = res.status;
    err.code = data?.error?.code;
    throw err;
  }
  return data;
}