import type { HuntingGroup } from './hunting-spots.data';

export interface HuntingLabels {
  title: string;
  intro: string;
  source: string;
  searchPlaceholder: string;
  groups: string;
  yourLevel: string;
  city: string;
  allCities: string;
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
    'Wybierz profesję i wpisz swój poziom, a zobaczysz miejsca w sam raz dla ciebie. Raw EXP i loot są na godzinę. Kliknij miejsce, żeby zobaczyć mapę, trasę i odporności potworów.',
  source: 'Rozpiska:',
  searchPlaceholder: 'Szukaj miejsca, potwora lub broni...',
  groups: 'Profesja',
  yourLevel: 'Twój poziom',
  city: 'Miasto',
  allCities: 'Każde miasto',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  level: 'Poziom',
  place: 'Miejsce',
  rawExp: 'Raw EXP/h',
  loot: 'Loot/h',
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
    'Pick a vocation and enter your level to see the places that fit you. Raw EXP and loot are per hour. Open a place to see the map, the route and monster resistances.',
  source: 'List:',
  searchPlaceholder: 'Search place, creature or weapon...',
  groups: 'Vocation',
  yourLevel: 'Your level',
  city: 'City',
  allCities: 'Any city',
  clearFilters: 'Clear',
  found: 'Results',
  level: 'Level',
  place: 'Place',
  rawExp: 'Raw EXP/h',
  loot: 'Loot/h',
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
