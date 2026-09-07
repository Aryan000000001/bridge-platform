const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const accessKey = 'bridge_access_token';
export type AuthUser = {
  id: string;
  role: 'CUSTOMER' | 'PROVIDER' | 'ADMIN';
  email: string;
  firstName: string;
  lastName: string;
  emailVerified: boolean;
};

export function getAccessToken() {
  return sessionStorage.getItem(accessKey);
}
export function setAccessToken(token: string) {
  sessionStorage.setItem(accessKey, token);
}
export function clearAccessToken() {
  sessionStorage.removeItem(accessKey);
}
async function request<T>(path: string, init: RequestInit = {}) {
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...init.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message ?? 'Something went wrong. Please try again.');
  }
  return response.status === 204 ? (undefined as T) : (response.json() as Promise<T>);
}
export const authApi = {
  signup: (body: Record<string, unknown>) =>
    request<{ verificationToken: string; developmentOtp?: string }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
  login: (body: { identifier: string; password: string }) =>
    request<{
      accessToken?: string;
      verificationRequired?: boolean;
      verificationToken?: string;
      developmentOtp?: string;
      user: AuthUser;
    }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  verifyOtp: (code: string) =>
    request<{ accessToken: string; user: AuthUser }>('/auth/verify-otp', {
      method: 'POST',
      headers: { Authorization: `Bearer ${getAccessToken()}` },
      body: JSON.stringify({ code }),
    }),
  forgotPassword: (identifier: string) =>
    request<{ developmentResetToken?: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    }),
  resetPassword: (resetToken: string, password: string) =>
    request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ resetToken, password }),
    }),
  logout: () => request('/auth/logout', { method: 'POST' }),
};
