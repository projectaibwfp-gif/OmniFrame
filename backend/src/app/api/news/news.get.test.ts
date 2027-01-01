import { beforeEach, describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  fetchNews: vi.fn(),
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

vi.mock('@/lib/tibiadata', () => tibiadataMocks);

import { GET } from './route';

describe('GET /api/news', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns news data', async () => {
    const data = { news: [], cachedAt: '2026-08-28T08:00:00.000Z' };
    tibiadataMocks.fetchNews.mockResolvedValue(data);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ data });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchNews.mockRejectedValue(new Error('upstream down'));

    const response = await GET();

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'INTERNAL_ERROR', message: 'Could not load Tibia news' },
    });
  });
});
