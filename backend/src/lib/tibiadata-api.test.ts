import { describe, expect, it, vi } from 'vitest';

const tibiadataMocks = vi.hoisted(() => ({
  TibiaDataNotFoundError: class TibiaDataNotFoundError extends Error {},
}));

vi.mock('./tibiadata', () => tibiadataMocks);

import { respondWithTibiaData } from './tibiadata-api';

const OPTIONS = { scope: 'worlds.get', resource: 'World' };

describe('respondWithTibiaData', () => {
  it('lets the CDN cache public data', async () => {
    const response = await respondWithTibiaData(async () => ({ worlds: [] }), OPTIONS);

    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toContain('s-maxage=900');
  });

  it.each([
    [404, new tibiadataMocks.TibiaDataNotFoundError('missing')],
    [502, new Error('upstream down')],
  ])('does not cache a %i answer', async (status, error) => {
    const response = await respondWithTibiaData(async () => {
      throw error;
    }, OPTIONS);

    expect(response.status).toBe(status);
    expect(response.headers.get('Cache-Control')).toBeNull();
  });
});
