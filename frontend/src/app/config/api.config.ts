import { resolveApiBaseUrl } from '@shared/runtime-config';

// Override via VITE_API_BASE_URL, e.g. when the backend runs elsewhere.
const configuredApiBaseUrl = import.meta.env['VITE_API_BASE_URL'];

export const API_BASE_URL = resolveApiBaseUrl(configuredApiBaseUrl, import.meta.env.PROD);

export function buildApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}
