import { getAccessToken } from './auth';
const base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
async function api<T>(path: string, init: RequestInit = {}) {
  const r = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getAccessToken()}`,
      ...init.headers,
    },
  });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message ?? 'Request failed');
  return r.status === 204 ? (undefined as T) : (r.json() as Promise<T>);
}
export const usersApi = {
  me: () => api<any>('/users/me'),
  update: (data: unknown) => api<any>('/users/me', { method: 'PATCH', body: JSON.stringify(data) }),
  addAddress: (data: unknown) =>
    api<any>('/users/me/addresses', { method: 'POST', body: JSON.stringify(data) }),
  deleteAddress: (id: string) => api(`/users/me/addresses/${id}`, { method: 'DELETE' }),
  deleteAccount: () => api('/users/me', { method: 'DELETE' }),
};
