import { beforeEach, describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  fetchCreatures: vi.fn(),
}));

vi.mock('@/lib/tibiadata', () => ({
  fetchCreatures: tibiadataMocks.fetchCreatures,
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

import { GET } from './route';

describe('GET /api/creatures', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns boosted creature and list', async () => {
    tibiadataMocks.fetchCreatures.mockResolvedValue({
      boosted: {
        name: 'Manticore',
        race: 'manticore',
        imageUrl: 'https://static.tibia.com/images/global/header/monsters/manticore.gif',
        featured: true,
      },
      creatureList: [
        {
          name: 'Manticore',
          race: 'manticore',
          imageUrl: 'https://static.tibia.com/images/global/header/monsters/manticore.gif',
          featured: true,
        },
        {
          name: 'Acid Blobs',
          race: 'acidblob',
          imageUrl: 'https://static.tibia.com/images/library/acidblob.gif',
          featured: false,
        },
      ],
    });

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      data: {
        boosted: {
          name: 'Manticore',
          race: 'manticore',
          imageUrl: 'https://static.tibia.com/images/global/header/monsters/manticore.gif',
          featured: true,
        },
        creatureList: [
          {
            name: 'Manticore',
            race: 'manticore',
            imageUrl: 'https://static.tibia.com/images/global/header/monsters/manticore.gif',
            featured: true,
          },
          {
            name: 'Acid Blobs',
            race: 'acidblob',
            imageUrl: 'https://static.tibia.com/images/library/acidblob.gif',
            featured: false,
          },
        ],
      },
    });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchCreatures.mockRejectedValue(new Error('upstream down'));

    const response = await GET();

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Could not load creatures',
      },
    });
  });
});
