export interface SpellsLabels {
  title: string;
  intro: string;
  found: string;
  pagination: string;
  searchPlaceholder: string;
  nameColumn: string;
  levelColumn: string;
  manaColumn: string;
  typeColumn: string;
  instant: string;
  rune: string;
  empty: string;
  loading: string;
  retry: string;
  error: string;
  previous: string;
  next: string;
}

// eslint-disable-next-line complexity
export function buildSpellsLabels(isPl: boolean): SpellsLabels {
  return {
    title: isPl ? 'Zaklęcia' : 'Spells',
    intro: isPl
      ? 'Wszystkie zaklęcia i runy w Tibii: wymagany poziom i mana.'
      : 'All Tibia spells and runes: required level and mana.',
    found: isPl ? 'Wyniki' : 'Results',
    pagination: isPl ? 'Stronicowanie zaklęć' : 'Spells pages',
    searchPlaceholder: isPl ? 'Nazwa zaklęcia...' : 'Spell name...',
    nameColumn: isPl ? 'Nazwa' : 'Name',
    levelColumn: isPl ? 'Poziom' : 'Level',
    manaColumn: isPl ? 'Mana' : 'Mana',
    typeColumn: isPl ? 'Typ' : 'Type',
    instant: 'Instant',
    rune: 'Rune',
    empty: isPl ? 'Brak zaklęć dla tej nazwy.' : 'No spells for this name.',
    loading: isPl ? 'Ładowanie zaklęć...' : 'Loading spells...',
    retry: isPl ? 'Spróbuj ponownie' : 'Retry',
    error: isPl ? 'Nie udało się pobrać listy zaklęć.' : 'Could not load the spells list.',
    previous: isPl ? 'Poprzednia' : 'Previous',
    next: isPl ? 'Następna' : 'Next',
  };
}
