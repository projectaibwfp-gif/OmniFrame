import { beforeEach, describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  fetchFansites: vi.fn(),
}));

const tibiadataCoreMocks = vi.hoisted(() => ({
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

vi.mock('@/lib/tibiadata', () => tibiadataCoreMocks);
vi.mock('@/lib/tibiadata-extra', () => tibiadataMocks);

import { GET } from './route';

describe('GET /api/fansites', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns promoted and supported fansites', async () => {
    const data = {
      promoted: [
        {
          contact: null,
          contentType: null,
          fansiteItem: false,
          fansiteItemUrl: null,
          homepage: 'https://example.com',
          languages: ['en'],
          logoUrl: 'https://example.com/logo.png',
          name: 'Example Fansite',
          socialMedia: null,
          specials: [],
        },
      ],
      supported: [],
    };
    tibiadataMocks.fetchFansites.mockResolvedValue(data);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ data });
  });

  it('returns 404 when TibiaData reports missing fansites', async () => {
    tibiadataMocks.fetchFansites.mockRejectedValue(
      new tibiadataCoreMocks.TibiaDataNotFoundError('Fansites not found'),
    );

    const response = await GET();

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'NOT_FOUND', message: 'fansites not found' },
    });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchFansites.mockRejectedValue(new Error('upstream down'));

    const response = await GET();

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'INTERNAL_ERROR', message: 'Could not load fansites' },
    });
  });
});
