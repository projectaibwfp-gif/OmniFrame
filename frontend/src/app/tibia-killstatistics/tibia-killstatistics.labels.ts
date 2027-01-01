export interface KillStatisticsLabels {
  title: string;
  intro: string;
  world: string;
  worldPlaceholder: string;
  refresh: string;
  updatedAt: string;
  found: string;
  searchPlaceholder: string;
  filters: string;
  all: string;
  today: string;
  week: string;
  old: string;
  race: string;
  killedDay: string;
  killedWeek: string;
  playersDay: string;
  playersWeek: string;
  worldsError: string;
  loading: string;
  error: string;
  noWorld: string;
  empty: string;
  pagination: string;
  previous: string;
  next: string;
}

const POLISH_LABELS: KillStatisticsLabels = {
  title: 'Killstatistics',
  intro:
    'Ile potworów padło na świecie i ilu graczy od nich zginęło. Filtr bossów pokazuje rasy z najwyżej 100 zabiciami w tygodniu.',
  world: 'Świat',
  worldPlaceholder: 'Wybierz świat',
  refresh: 'Odśwież',
  updatedAt: 'stan z',
  found: 'Wyniki',
  searchPlaceholder: 'Szukaj potwora...',
  filters: 'Filtr bossów',
  all: 'Wszystko',
  today: 'Bossy dziś',
  week: 'Bossy w tym tygodniu',
  old: 'Dawno nie padły',
  race: 'Potwór',
  killedDay: 'Zabite (dzień)',
  killedWeek: 'Zabite (tydzień)',
  playersDay: 'Zabici gracze (dzień)',
  playersWeek: 'Zabici gracze (tydzień)',
  worldsError: 'Nie udało się pobrać listy światów.',
  loading: 'Ładuję statystyki...',
  error: 'Nie udało się pobrać statystyk.',
  noWorld: 'Wybierz świat, żeby zobaczyć statystyki.',
  empty: 'Brak wpisów dla tego filtra.',
  pagination: 'Stronicowanie statystyk',
  previous: 'Poprzednia',
  next: 'Następna',
};

const ENGLISH_LABELS: KillStatisticsLabels = {
  title: 'Kill statistics',
  intro:
    'How many creatures were killed on a world and how many players they killed. The boss filter shows races with at most 100 kills a week.',
  world: 'World',
  worldPlaceholder: 'Select world',
  refresh: 'Refresh',
  updatedAt: 'as of',
  found: 'Results',
  searchPlaceholder: 'Search creature...',
  filters: 'Boss filter',
  all: 'All',
  today: 'Bosses today',
  week: 'Bosses this week',
  old: 'Not killed lately',
  race: 'Creature',
  killedDay: 'Killed (day)',
  killedWeek: 'Killed (week)',
  playersDay: 'Players killed (day)',
  playersWeek: 'Players killed (week)',
  worldsError: 'Could not load the worlds list.',
  loading: 'Loading statistics...',
  error: 'Could not load statistics.',
  noWorld: 'Select a world to see its statistics.',
  empty: 'No entries for this filter.',
  pagination: 'Statistics pages',
  previous: 'Previous',
  next: 'Next',
};

export function buildKillStatisticsLabels(isPl: boolean): KillStatisticsLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
