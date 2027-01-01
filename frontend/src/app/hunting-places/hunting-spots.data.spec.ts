import { describe, expect, it } from 'vitest';
import { HUNTING_PLACES } from './hunting-places.data';
import { HUNTING_SPOTS, infoForPlace, parseAmount, spotsForPlace } from './hunting-spots.data';

describe('parseAmount', () => {
  it.each([
    ['45k', 45_000],
    ['1.5kk', 1_500_000],
    ['3kk-3.5kk', 3_000_000],
    ['12kk+', 12_000_000],
    [undefined, 0],
  ])('reads %s as %i', (value, expected) => {
    expect(parseAmount(value)).toBe(expected);
  });
});

describe('HUNTING_SPOTS', () => {
  it('links only to existing places', () => {
    const placeIds = new Set(HUNTING_PLACES.map((place) => place.id));
    const broken = HUNTING_SPOTS.filter((spot) => spot.placeId && !placeIds.has(spot.placeId));

    expect(broken).toEqual([]);
  });

  it('keeps every place with details on the list', () => {
    const missing = HUNTING_PLACES.filter((place) => spotsForPlace(place.id).length === 0);

    expect(missing).toEqual([]);
  });
});

describe('place details', () => {
  it('adds the city and creatures to places without their own page', () => {
    const spot = HUNTING_SPOTS.find(({ name }) => name === 'Haunted Treelings Vengoth');

    expect(spot?.city).toBe('Yalahar');
    expect(spot?.creatures?.[0]).toBe('Haunted Treeling');
  });

  it('returns an empty object for an unknown place', () => {
    expect(infoForPlace({ id: 'missing', name: 'Missing place' })).toEqual({});
  });
});
