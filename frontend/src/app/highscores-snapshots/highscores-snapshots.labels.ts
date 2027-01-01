export interface HighscoresLabels {
  title: string;
  intro: string;
  world: string;
  allWorlds: string;
  sortDesc: string;
  sortAsc: string;
  refresh: string;
  found: string;
  loading: string;
  error: string;
  empty: string;
  character: string;
  vocation: string;
  level: string;
  rank: string;
  experience: string;
  change: string;
  date: string;
  history: string;
  pagination: string;
  previous: string;
  next: string;
}

const POLISH_LABELS: HighscoresLabels = {
  title: 'Highscores',
  intro:
    'Zapis highscores co 12 godzin. Kolumna „Zmiana EXP” pokazuje przyrost od poprzedniego dnia.',
  world: 'Świat',
  allWorlds: 'Wszystkie światy',
  sortDesc: 'Poziom: od najwyższego',
  sortAsc: 'Poziom: od najniższego',
  refresh: 'Odśwież',
  found: 'Wyniki',
  loading: 'Ładuję highscores...',
  error: 'Nie udało się pobrać highscores.',
  empty: 'Brak wpisów dla tego świata.',
  character: 'Postać',
  vocation: 'Profesja',
  level: 'Poziom',
  rank: 'Miejsce',
  experience: 'EXP',
  change: 'Zmiana EXP',
  date: 'Data',
  history: 'Starsze',
  pagination: 'Stronicowanie highscores',
  previous: 'Poprzednia',
  next: 'Następna',
};

const ENGLISH_LABELS: HighscoresLabels = {
  title: 'Highscores',
  intro:
    'Highscores saved every 12 hours. The “EXP change” column shows the gain since the day before.',
  world: 'World',
  allWorlds: 'All worlds',
  sortDesc: 'Level: highest first',
  sortAsc: 'Level: lowest first',
  refresh: 'Refresh',
  found: 'Results',
  loading: 'Loading highscores...',
  error: 'Could not load highscores.',
  empty: 'No entries for this world.',
  character: 'Character',
  vocation: 'Vocation',
  level: 'Level',
  rank: 'Rank',
  experience: 'EXP',
  change: 'EXP change',
  date: 'Date',
  history: 'Older',
  pagination: 'Highscores pages',
  previous: 'Previous',
  next: 'Next',
};

export function buildHighscoresLabels(isPl: boolean): HighscoresLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
