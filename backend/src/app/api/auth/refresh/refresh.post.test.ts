import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequest } from '@/test/http';

const authMocks = vi.hoisted(() => ({
  clearSessionCookie: vi.fn(),
  refreshSessionCookie: vi.fn(),
  SessionRejectedError: class SessionRejectedError extends Error {},
}));

vi.mock('@/lib/auth', () => ({
  clearSessionCookie: authMocks.clearSessionCookie,
  refreshSessionCookie: authMocks.refreshSessionCookie,
  SessionRejectedError: authMocks.SessionRejectedError,
}));

import { POST } from './route';

describe('POST /api/auth/refresh', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('refreshes the session when refresh token is valid', async () => {
    authMocks.refreshSessionCookie.mockResolvedValue(undefined);

    const response = await POST(
      createRequest('http://localhost/api/auth/refresh', { method: 'POST' }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      data: {
        refreshed: true,
      },
    });
  });

  it('returns 401 and clears cookies when the refresh token is rejected', async () => {
    authMocks.refreshSessionCookie.mockRejectedValue(new authMocks.SessionRejectedError('expired'));

    const response = await POST(
      createRequest('http://localhost/api/auth/refresh', { method: 'POST' }),
    );

    expect(response.status).toBe(401);
    expect(authMocks.clearSessionCookie).toHaveBeenCalledTimes(1);
    await expect(response.json()).resolves.toEqual({
      error: {
        code: 'AUTH_REFRESH_FAILED',
        message: 'Authentication required',
      },
    });
  });

  it('keeps the session when the refresh could not be checked', async () => {
    authMocks.refreshSessionCookie.mockRejectedValue(new Error('database unreachable'));

    const response = await POST(
      createRequest('http://localhost/api/auth/refresh', { method: 'POST' }),
    );

    expect(response.status).toBe(503);
    expect(authMocks.clearSessionCookie).not.toHaveBeenCalled();
  });
});
