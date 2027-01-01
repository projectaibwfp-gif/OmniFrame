export interface BoostedLabels {
  title: string;
  intro: string;
  boss: string;
  creature: string;
  noBoosted: string;
  kinds: string;
  bosses: string;
  creatures: string;
  searchPlaceholder: string;
  found: string;
  empty: string;
  loading: string;
  error: string;
  retry: string;
  pagination: string;
  previous: string;
  next: string;
}

const POLISH_LABELS: BoostedLabels = {
  title: 'Boosted boss i creature',
  intro:
    'Dzisiejszy boosted boss i boosted creature. Zmieniają się codziennie po server save. Kliknij potwora, żeby zobaczyć odporności i loot.',
  boss: 'Boosted boss',
  creature: 'Boosted creature',
  noBoosted: 'Brak danych na dziś',
  kinds: 'Lista',
  bosses: 'Bossy',
  creatures: 'Potwory',
  searchPlaceholder: 'Szukaj po nazwie...',
  found: 'Wyniki',
  empty: 'Nie ma nic o takiej nazwie.',
  loading: 'Ładuję listę...',
  error: 'Nie udało się pobrać listy.',
  retry: 'Spróbuj ponownie',
  pagination: 'Stronicowanie listy',
  previous: 'Poprzednia',
  next: 'Następna',
};

const ENGLISH_LABELS: BoostedLabels = {
  title: 'Boosted boss and creature',
  intro:
    "Today's boosted boss and boosted creature. They change daily after server save. Click a creature to see its resistances and loot.",
  boss: 'Boosted boss',
  creature: 'Boosted creature',
  noBoosted: 'No data for today',
  kinds: 'List',
  bosses: 'Bosses',
  creatures: 'Creatures',
  searchPlaceholder: 'Search by name...',
  found: 'Results',
  empty: 'Nothing matches this name.',
  loading: 'Loading the list...',
  error: 'Could not load the list.',
  retry: 'Try again',
  pagination: 'List pages',
  previous: 'Previous',
  next: 'Next',
};

export function buildBoostedLabels(isPl: boolean): BoostedLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
