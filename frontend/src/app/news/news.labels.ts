export interface NewsLabels {
  title: string;
  searchPlaceholder: string;
  categoryLabel: string;
  typeLabel: string;
  all: string;
  clearFilters: string;
  results: string;
  updatedAt: string;
  date: string;
  newsTitle: string;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
  loading: string;
  error: string;
  retry: string;
}

const POLISH_LABELS: NewsLabels = {
  title: 'Aktualności',
  searchPlaceholder: 'Szukaj newsa...',
  categoryLabel: 'Kategoria',
  typeLabel: 'Typ',
  all: 'wszystkie',
  clearFilters: 'Wyczyść',
  results: 'Wyniki',
  updatedAt: 'stan z',
  date: 'Data',
  newsTitle: 'Tytuł',
  pagination: 'Stronicowanie newsów',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak newsów dla tych filtrów. Zmień kategorię albo szukane słowo.',
  loading: 'Ładuję newsy...',
  error: 'Nie udało się załadować newsów.',
  retry: 'Spróbuj ponownie',
};

const ENGLISH_LABELS: NewsLabels = {
  title: 'News',
  searchPlaceholder: 'Search news...',
  categoryLabel: 'Category',
  typeLabel: 'Type',
  all: 'all',
  clearFilters: 'Clear',
  results: 'Results',
  updatedAt: 'as of',
  date: 'Date',
  newsTitle: 'Title',
  pagination: 'News pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No news for these filters. Change the category or the search text.',
  loading: 'Loading news...',
  error: 'Could not load news.',
  retry: 'Try again',
};

export function buildNewsLabels(isPl: boolean): NewsLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
