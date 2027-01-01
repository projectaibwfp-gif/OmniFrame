export interface QuestLabels {
  title: string;
  intro: string;
  searchPlaceholder: string;
  all: string;
  cityLabel: string;
  categoryLabel: string;
  clearFilters: string;
  found: string;
  name: string;
  level: string;
  description: string;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
  main: string;
  side: string;
  daily: string;
  access: string;
}

const POLISH_LABELS: QuestLabels = {
  title: 'Questy',
  intro: 'Wymagany poziom, nagrody i przebieg questa. Spoiler jest na stronie danego questa.',
  searchPlaceholder: 'Szukaj questa...',
  all: 'wszystkie',
  cityLabel: 'Miasto',
  categoryLabel: 'Kategoria',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  name: 'Nazwa',
  level: 'Poziom',
  description: 'Opis',
  pagination: 'Stronicowanie questów',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak questów dla tych filtrów.',
  main: 'Główny',
  side: 'Poboczny',
  daily: 'Dzienny',
  access: 'Dostęp',
};

const ENGLISH_LABELS: QuestLabels = {
  title: 'Quests',
  intro: 'Required level, rewards and walkthrough. The spoiler is on the page of each quest.',
  searchPlaceholder: 'Search quest...',
  all: 'all',
  cityLabel: 'City',
  categoryLabel: 'Category',
  clearFilters: 'Clear',
  found: 'Results',
  name: 'Name',
  level: 'Level',
  description: 'Description',
  pagination: 'Quests pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No quests for these filters.',
  main: 'Main',
  side: 'Side',
  daily: 'Daily',
  access: 'Access',
};

export function buildQuestLabels(isPl: boolean): QuestLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
