import type { QuestType } from './quests.data';

export type QuestTab = 'guides' | 'all' | Exclude<QuestType, 'quest'>;

export interface QuestLabels {
  title: string;
  intro: string;
  source: string;
  tabs: Record<QuestTab, string>;
  tabsLabel: string;
  searchPlaceholder: string;
  allCities: string;
  cityLabel: string;
  yourLevel: string;
  clearFilters: string;
  found: string;
  name: string;
  level: string;
  recommended: string;
  noLevel: string;
  rewards: string;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
}

const POLISH_LABELS: QuestLabels = {
  title: 'Questy',
  intro:
    'Wymagany i zalecany poziom, nagrody, potwory i przebieg. Najważniejsze questy mają opis krok po kroku.',
  source: 'Dane:',
  tabs: {
    guides: 'Z opisem',
    all: 'Wszystkie',
    outfit: 'Outfity',
    start: 'Na start',
  },
  tabsLabel: 'Rodzaj questów',
  searchPlaceholder: 'Szukaj questa lub nagrody...',
  allCities: 'Każde miasto',
  cityLabel: 'Miasto',
  yourLevel: 'Twój poziom',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  name: 'Quest',
  level: 'Wymagany',
  recommended: 'Zalecany',
  noLevel: 'brak',
  rewards: 'Nagrody',
  pagination: 'Stronicowanie questów',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak questów dla tych filtrów.',
};

const ENGLISH_LABELS: QuestLabels = {
  title: 'Quests',
  intro:
    'Required and recommended level, rewards, creatures and walkthrough. The main quests have step by step guides (in Polish).',
  source: 'Data:',
  tabs: {
    guides: 'With a guide',
    all: 'All',
    outfit: 'Outfits',
    start: 'Beginner',
  },
  tabsLabel: 'Kind of quests',
  searchPlaceholder: 'Search quest or reward...',
  allCities: 'Any city',
  cityLabel: 'City',
  yourLevel: 'Your level',
  clearFilters: 'Clear',
  found: 'Results',
  name: 'Quest',
  level: 'Required',
  recommended: 'Recommended',
  noLevel: 'none',
  rewards: 'Rewards',
  pagination: 'Quests pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No quests for these filters.',
};

export function buildQuestLabels(isPl: boolean): QuestLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
