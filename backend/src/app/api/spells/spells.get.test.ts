import { beforeEach, describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  fetchSpells: vi.fn(),
}));

const tibiadataCoreMocks = vi.hoisted(() => ({
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

vi.mock('@/lib/tibiadata', () => tibiadataCoreMocks);
vi.mock('@/lib/tibiadata-extra', () => tibiadataMocks);

import { GET } from './route';

describe('GET /api/spells', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns spells overview', async () => {
    const data = {
      spellList: [
        {
          formula: null,
          groupAttack: false,
          groupHealing: false,
          groupSupport: true,
          level: null,
          mana: 5,
          name: 'Light',
          premiumOnly: false,
          price: 5,
          spellId: 'utevo lux',
          typeInstant: true,
          typeRune: false,
        },
      ],
      spellsFilter: 'all',
    };
    tibiadataMocks.fetchSpells.mockResolvedValue(data);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ data });
  });

  it('returns 404 when TibiaData reports missing spells', async () => {
    tibiadataMocks.fetchSpells.mockRejectedValue(
      new tibiadataCoreMocks.TibiaDataNotFoundError('Spells not found'),
    );

    const response = await GET();

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'NOT_FOUND', message: 'spells not found' },
    });
  });

  it('returns 502 when upstream request fails', async () => {
    tibiadataMocks.fetchSpells.mockRejectedValue(new Error('upstream down'));

    const response = await GET();

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: { code: 'INTERNAL_ERROR', message: 'Could not load spells' },
    });
  });
});
