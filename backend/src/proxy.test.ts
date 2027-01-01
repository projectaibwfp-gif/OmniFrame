import { describe, expect, it } from 'vitest';
import { createRequest } from '@/test/http';
import { proxy } from './proxy';

const API_URL = 'http://localhost/api/auth/logout';

function requestFrom(origin: string | null, method = 'POST') {
  return createRequest(API_URL, {
    method,
    headers: origin === null ? {} : { origin },
  });
}

describe('proxy caching', () => {
  it('never lets a shared cache store auth responses', () => {
    const response = proxy(createRequest('http://localhost/api/auth/me'));

    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
  });

  it('leaves caching of public data to the route', () => {
    const response = proxy(createRequest('http://localhost/api/news'));

    expect(response.headers.get('Cache-Control')).toBeNull();
  });
});

describe('proxy CSRF origin check', () => {
  it('rejects a mutation from a foreign origin', async () => {
    const response = proxy(requestFrom('https://evil.example'));

    expect(response.status).toBe(403);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'CSRF_ORIGIN_NOT_ALLOWED', message: 'Request origin is not allowed' },
    });
  });

  it('accepts a mutation from the frontend origin', () => {
    const response = proxy(requestFrom('http://localhost:4200'));

    expect(response.status).toBe(200);
  });

  it('accepts a mutation from the backend origin (Swagger UI)', () => {
    const response = proxy(requestFrom('http://localhost'));

    expect(response.status).toBe(200);
  });

  it('accepts a mutation without Origin from a non-browser client', () => {
    const response = proxy(requestFrom(null));

    expect(response.status).toBe(200);
  });

  it('does not check safe methods', () => {
    const response = proxy(requestFrom('https://evil.example', 'GET'));

    expect(response.status).toBe(200);
  });
});
