const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function sendRequest(payload) {
  const res = await fetch(`${BASE_URL}/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getRequestsByStudent(email) {
  const res = await fetch(`${BASE_URL}/requests/student/${email}`, { cache: 'no-store' });
  return res.json();
}

export async function getRequestsByRecipient(email) {
  const res = await fetch(`${BASE_URL}/requests/recipient/${email}`, { cache: 'no-store' });
  return res.json();
}

export async function updateRequestStatus(id, status) {
  const res = await fetch(`${BASE_URL}/requests/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function cancelRequest(id) {
  const res = await fetch(`${BASE_URL}/requests/${id}`, { method: 'DELETE' });
  return res.json();
}