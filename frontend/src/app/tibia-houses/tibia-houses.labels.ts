export interface HousesLabels {
  title: string;
  intro: string;
  worldLabel: string;
  worldPlaceholder: string;
  townLabel: string;
  townPlaceholder: string;
  searchAction: string;
  noSelection: string;
  housesTitle: string;
  guildhallsTitle: string;
  houseColumn: string;
  sizeColumn: string;
  rentColumn: string;
  statusColumn: string;
  rented: string;
  auctioned: string;
  free: string;
  empty: string;
  loading: string;
  error: string;
  worldsError: string;
}

// eslint-disable-next-line complexity
export function buildHousesLabels(isPl: boolean): HousesLabels {
  return {
    title: isPl ? 'Domy' : 'Houses',
    intro: isPl
      ? 'Które domy i guildhalle w mieście są wolne, licytowane albo wynajęte.'
      : 'Which houses and guildhalls in a town are free, auctioned or rented.',
    worldLabel: isPl ? 'Świat' : 'World',
    worldPlaceholder: isPl ? 'Wybierz świat' : 'Select world',
    townLabel: isPl ? 'Miasto' : 'Town',
    townPlaceholder: isPl ? 'Miasto, np. Thais' : 'Town, e.g. Thais',
    searchAction: isPl ? 'Pokaż' : 'Show',
    noSelection: isPl
      ? 'Wybierz świat i miasto, aby zobaczyć domy.'
      : 'Select a world and town to see houses.',
    housesTitle: isPl ? 'Domy' : 'Houses',
    guildhallsTitle: isPl ? 'Guildhalle' : 'Guildhalls',
    houseColumn: isPl ? 'Nazwa' : 'Name',
    sizeColumn: isPl ? 'Rozmiar' : 'Size',
    rentColumn: isPl ? 'Czynsz' : 'Rent',
    statusColumn: isPl ? 'Status' : 'Status',
    rented: isPl ? 'Wynajęty' : 'Rented',
    auctioned: isPl ? 'Licytowany' : 'Auctioned',
    free: isPl ? 'Wolny' : 'Free',
    empty: isPl ? 'Brak domów w tym mieście.' : 'No houses in this town.',
    loading: isPl ? 'Ładowanie domów...' : 'Loading houses...',
    error: isPl ? 'Nie udało się pobrać listy domów.' : 'Could not load the houses list.',
    worldsError: isPl ? 'Nie udało się pobrać listy światów.' : 'Could not load the worlds list.',
  };
}
