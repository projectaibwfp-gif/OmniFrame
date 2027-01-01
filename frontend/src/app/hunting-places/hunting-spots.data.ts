import type { Vocation } from '../tibia/vocation';
import { HUNTING_PLACES, type HuntingPlace } from './hunting-places.data';
import { weaponTypesForPlace } from './hunting-places.weapon-type';
import tibiaPalSpots from './hunting-spots.json';

export const TEAMHUNTS = 'Teamhunts';
export const HUNTING_SPOTS_SOURCE = { name: 'TibiaPal', url: 'https://tibiapal.com/hunting' };

export type HuntingGroup = Vocation | typeof TEAMHUNTS;

/** Jeden wiersz rozpiski: miejsce dla konkretnej profesji od danego poziomu. */
export interface HuntingSpot {
  group: HuntingGroup;
  level: number;
  name: string;
  rawExp?: string;
  loot?: string;
  /** Broń, amunicja, mastery albo czary - zależnie od profesji. */
  setup?: string;
  /** Id miejsca z `hunting-places.json`, jeśli mamy do niego mapę i potwory. */
  placeId?: string;
}

const FULL_TEAM_SIZE = 4;
const AMOUNT_PATTERN = /^([\d.]+)(k*)/;
const THOUSAND = 1000;

const imported = tibiaPalSpots as HuntingSpot[];
const importedPlaceIds = new Set(imported.map((spot) => spot.placeId));

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function spotsFromPlace(place: HuntingPlace): HuntingSpot[] {
  const isForFullTeam = place.recommendedVocations.length >= FULL_TEAM_SIZE;
  const groups: HuntingGroup[] = isForFullTeam
    ? [...place.recommendedVocations, TEAMHUNTS]
    : place.recommendedVocations;

  return groups.map((group) => ({
    group,
    level: place.minLevel,
    name: place.name,
    rawExp: place.rawExp,
    loot: place.profit,
    setup: group === 'Knight' ? weaponTypesForPlace(place).map(capitalize).join(', ') : undefined,
    placeId: place.id,
  }));
}

/** Rozpiska z TibiaPal uzupełniona o nasze miejsca, których tam nie ma. */
export const HUNTING_SPOTS: readonly HuntingSpot[] = [
  ...imported,
  ...HUNTING_PLACES.filter((place) => !importedPlaceIds.has(place.id)).flatMap(spotsFromPlace),
];

export function spotsForPlace(placeId: string): HuntingSpot[] {
  return HUNTING_SPOTS.filter((spot) => spot.placeId === placeId);
}

/** `"1.5kk"` → 1500000; zakres liczy się od dolnej wartości, brak danych to 0. */
export function parseAmount(value: string | undefined): number {
  const match = AMOUNT_PATTERN.exec(value ?? '');
  return match ? Number(match[1]) * THOUSAND ** match[2].length : 0;
}
