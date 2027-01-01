import { resolveApiBaseUrl } from '@shared/runtime-config';

// The API is always called on the page's own origin: in production through the
// rewrite in vercel.json, in dev through the Vite proxy. Override via
// VITE_API_BASE_URL.
const configuredApiBaseUrl = import.meta.env['VITE_API_BASE_URL'];

export const API_BASE_URL = resolveApiBaseUrl(configuredApiBaseUrl, import.meta.env.PROD);

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}
