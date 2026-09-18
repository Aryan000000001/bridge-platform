'use client';
import { createApiClient } from '@bridge/api-client';

const accessKey = 'bridge_access_token';
const baseUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export const adminApi = createApiClient({
  baseUrl,
  getAccessToken: () =>
    typeof window === 'undefined' ? null : window.sessionStorage.getItem(accessKey),
});

export const setAdminAccessToken = (token: string) =>
  window.sessionStorage.setItem(accessKey, token);
export const clearAdminAccessToken = () => window.sessionStorage.removeItem(accessKey);
export const getAdminAccessToken = () =>
  typeof window === 'undefined' ? null : window.sessionStorage.getItem(accessKey);
