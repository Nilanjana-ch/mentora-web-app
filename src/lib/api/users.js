const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// export async function addUser(payload) {
//   const res = await fetch(`${BASE_URL}/users`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });
//   return res.json();
// }

export async function getUserByEmail(email) {
  const res = await fetch(`${BASE_URL}/users/${email}`, { cache: 'no-store' });
  return res.json();
}

export async function getUsersByRole(role) {
  const res = await fetch(`${BASE_URL}/users?role=${role}`, { cache: 'no-store' });
  return res.json();
}

export async function updateUser(email, payload) {
  const res = await fetch(`${BASE_URL}/users/${email}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}