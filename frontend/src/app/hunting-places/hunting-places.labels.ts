import type { HuntingGroup } from './hunting-spots.data';

export interface HuntingLabels {
  title: string;
  intro: string;
  source: string;
  searchPlaceholder: string;
  groups: string;
  levelFrom: string;
  levelTo: string;
  clearFilters: string;
  found: string;
  level: string;
  place: string;
  rawExp: string;
  loot: string;
  setup: Record<HuntingGroup, string>;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
}

const POLISH_LABELS: HuntingLabels = {
  title: 'Miejsca polowań',
  intro:
    'Gdzie expić w Tibii na danym poziomie i profesji. Raw EXP i loot to wartości na godzinę. Miejsca z linkiem mają mapę, trasę i odporności potworów.',
  source: 'Źródło rozpiski:',
  searchPlaceholder: 'Szukaj miejsca lub broni...',
  groups: 'Profesja',
  levelFrom: 'Poziom od',
  levelTo: 'Poziom do',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  level: 'Poziom',
  place: 'Miejsce',
  rawExp: 'Raw EXP',
  loot: 'Loot',
  setup: {
    Knight: 'Broń',
    Paladin: 'Amunicja / barrage',
    Druid: 'Czary i runy',
    Sorcerer: 'Mastery',
    Monk: 'Broń',
    Teamhunts: '',
  },
  pagination: 'Stronicowanie miejsc polowań',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak miejsc dla tych filtrów. Zmień poziom albo szukane słowo.',
};

const ENGLISH_LABELS: HuntingLabels = {
  title: 'Hunting places',
  intro:
    'Where to hunt in Tibia for your level and vocation. Raw EXP and loot are per hour. Linked places have a map, a route and monster resistances.',
  source: 'Source of the list:',
  searchPlaceholder: 'Search place or weapon...',
  groups: 'Vocation',
  levelFrom: 'Level from',
  levelTo: 'Level to',
  clearFilters: 'Clear',
  found: 'Results',
  level: 'Level',
  place: 'Place',
  rawExp: 'Raw EXP',
  loot: 'Loot',
  setup: {
    Knight: 'Weapon',
    Paladin: 'Ammo / barrage',
    Druid: 'Spells and runes',
    Sorcerer: 'Mastery',
    Monk: 'Weapon',
    Teamhunts: '',
  },
  pagination: 'Hunting places pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No places for these filters. Change the level or the search text.',
};

export function buildHuntingLabels(isPl: boolean): HuntingLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
