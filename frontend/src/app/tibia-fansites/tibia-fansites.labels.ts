export interface FansitesLabels {
  title: string;
  intro: string;
  promotedTitle: string;
  supportedTitle: string;
  name: string;
  languages: string;
  fansiteItem: string;
  specials: string;
  yes: string;
  no: string;
  loading: string;
  retry: string;
  error: string;
}

// eslint-disable-next-line complexity
export function buildFansitesLabels(isPl: boolean): FansitesLabels {
  return {
    title: isPl ? "Fansite'y" : 'Fansites',
    intro: isPl
      ? "Oficjalne fansite'y Tibii promowane i wspierane przez CipSoft."
      : 'Official Tibia fansites promoted and supported by CipSoft.',
    promotedTitle: isPl ? 'Promowane' : 'Promoted',
    supportedTitle: isPl ? 'Wspierane' : 'Supported',
    name: isPl ? 'Strona' : 'Site',
    languages: isPl ? 'Języki' : 'Languages',
    fansiteItem: 'Fansite item',
    specials: isPl ? 'Specjalność' : 'Specials',
    yes: isPl ? 'Tak' : 'Yes',
    no: isPl ? 'Nie' : 'No',
    loading: isPl ? "Ładowanie fansite'ów..." : 'Loading fansites...',
    retry: isPl ? 'Spróbuj ponownie' : 'Retry',
    error: isPl ? "Nie udało się pobrać listy fansite'ów." : 'Could not load the fansites list.',
  };
}
