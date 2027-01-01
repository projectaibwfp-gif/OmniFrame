import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRequest } from '@/test/http';

const tibiadataMocks = vi.hoisted(() => ({
  fetchKillStatistics: vi.fn(),
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

vi.mock('@/lib/tibiadata', () => tibiadataMocks);

import { GET } from './route';

const params = (world: string) => ({ params: Promise.resolve({ world }) });

describe('GET /api/killstatistics/:world', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns world statistics', async () => {
    const data = {
      world: 'Dia',
      updatedAt: null,
      entries: [],
    };
    tibiadataMocks.fetchKillStatistics.mockResolvedValue(data);

    const response = await GET(
      createRequest('http://localhost/api/killstatistics/Dia'),
      params('Dia'),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ data });
    expect(tibiadataMocks.fetchKillStatistics).toHaveBeenCalledWith('Dia');
  });

  it('returns 404 when TibiaData reports missing kill statistics', async () => {
    tibiadataMocks.fetchKillStatistics.mockRejectedValue(
      new tibiadataMocks.TibiaDataNotFoundError('Kill statistics not found'),
    );

    const response = await GET(
      createRequest('http://localhost/api/killstatistics/Atlantis'),
      params('Atlantis'),
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'NOT_FOUND', message: 'Kill statistics not found' },
    });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchKillStatistics.mockRejectedValue(new Error('upstream down'));

    const response = await GET(
      createRequest('http://localhost/api/killstatistics/Dia'),
      params('Dia'),
    );

    expect(response.status).toBe(502);
  });
});
