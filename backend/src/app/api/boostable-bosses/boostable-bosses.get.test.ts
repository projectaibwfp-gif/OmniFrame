import { beforeEach, describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  fetchBoostableBosses: vi.fn(),
}));

vi.mock('@/lib/tibiadata', () => ({
  fetchBoostableBosses: tibiadataMocks.fetchBoostableBosses,
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

import { GET } from './route';

describe('GET /api/boostable-bosses', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns boosted boss and list', async () => {
    tibiadataMocks.fetchBoostableBosses.mockResolvedValue({
      boosted: {
        name: 'Lloyd',
        imageUrl: 'https://static.tibia.com/images/library/lloyd.gif',
        featured: true,
      },
      boostableBossList: [
        {
          name: 'Lloyd',
          imageUrl: 'https://static.tibia.com/images/library/lloyd.gif',
          featured: true,
        },
        {
          name: 'Diblis the Fair',
          imageUrl: 'https://static.tibia.com/images/library/diblis_the_fair.gif',
          featured: false,
        },
      ],
    });

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      data: {
        boosted: {
          name: 'Lloyd',
          imageUrl: 'https://static.tibia.com/images/library/lloyd.gif',
          featured: true,
        },
        boostableBossList: [
          {
            name: 'Lloyd',
            imageUrl: 'https://static.tibia.com/images/library/lloyd.gif',
            featured: true,
          },
          {
            name: 'Diblis the Fair',
            imageUrl: 'https://static.tibia.com/images/library/diblis_the_fair.gif',
            featured: false,
          },
        ],
      },
    });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchBoostableBosses.mockRejectedValue(new Error('upstream down'));

    const response = await GET();

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Could not load boostable bosses',
      },
    });
  });
});
