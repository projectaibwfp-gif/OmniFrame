export interface CharmLabels {
  title: string;
  intro: string;
  searchPlaceholder: string;
  all: string;
  cityLabel: string;
  vocationLabel: string;
  clearFilters: string;
  found: string;
  level: string;
  creature: string;
  place: string;
  professions: string;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
}

const POLISH_LABELS: CharmLabels = {
  title: 'Charm places',
  intro: 'Gdzie robić bestiariusz i charmy: potwór, miejsce, poziom i profesje.',
  searchPlaceholder: 'Szukaj potwora lub miejsca...',
  all: 'wszystkie',
  cityLabel: 'Miasto',
  vocationLabel: 'Profesja',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  level: 'Poziom',
  creature: 'Potwór',
  place: 'Miejsce',
  professions: 'Profesje',
  pagination: 'Stronicowanie charm places',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak miejsc dla tych filtrów.',
};

const ENGLISH_LABELS: CharmLabels = {
  title: 'Charm places',
  intro: 'Where to fill the bestiary and earn charms: creature, place, level and vocations.',
  searchPlaceholder: 'Search creature or place...',
  all: 'all',
  cityLabel: 'City',
  vocationLabel: 'Vocation',
  clearFilters: 'Clear',
  found: 'Results',
  level: 'Level',
  creature: 'Creature',
  place: 'Place',
  professions: 'Vocations',
  pagination: 'Charm places pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No places for these filters.',
};

export function buildCharmLabels(isPl: boolean): CharmLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
