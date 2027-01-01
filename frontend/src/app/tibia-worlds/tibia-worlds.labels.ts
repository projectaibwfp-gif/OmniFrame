export interface WorldsLabels {
  title: string;
  intro: string;
  searchPlaceholder: string;
  playersOnline: string;
  recordLabel: string;
  regularTitle: string;
  tournamentTitle: string;
  nameColumn: string;
  pvpType: string;
  location: string;
  playersOnlineColumn: string;
  transferType: string;
  loading: string;
  retry: string;
  error: string;
}

// eslint-disable-next-line complexity
export function buildWorldsLabels(isPl: boolean): WorldsLabels {
  return {
    title: isPl ? 'Światy' : 'Worlds',
    intro: isPl
      ? 'Wszystkie światy Tibii: gracze online, typ PvP, lokalizacja i transfery.'
      : 'All Tibia worlds: players online, PvP type, location and transfers.',
    searchPlaceholder: isPl ? 'Szukaj świata...' : 'Search world...',
    playersOnline: isPl ? 'Graczy online' : 'Players online',
    recordLabel: isPl ? 'Rekord' : 'Record',
    regularTitle: isPl ? 'Światy regularne' : 'Regular worlds',
    tournamentTitle: isPl ? 'Światy turniejowe' : 'Tournament worlds',
    nameColumn: isPl ? 'Nazwa' : 'Name',
    pvpType: isPl ? 'Typ PvP' : 'PvP type',
    location: isPl ? 'Lokalizacja' : 'Location',
    playersOnlineColumn: isPl ? 'Online' : 'Online',
    transferType: isPl ? 'Transfer' : 'Transfer',
    loading: isPl ? 'Ładowanie światów...' : 'Loading worlds...',
    retry: isPl ? 'Spróbuj ponownie' : 'Retry',
    error: isPl ? 'Nie udało się pobrać listy światów.' : 'Could not load the worlds list.',
  };
}
