export interface AppLabels {
  boss: string;
  creature: string;
  login: string;
  logout: string;
  loggingOut: string;
  logoutFailed: string;
  menu: string;
  close: string;
  navigation: string;
  disclaimer: string;
  privacy: string;
}

export function buildAppLabels(isPl: boolean): AppLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}

const POLISH_LABELS: AppLabels = {
  boss: 'Boss',
  creature: 'Creature',
  login: 'Zaloguj',
  logout: 'Wyloguj',
  loggingOut: 'Wylogowuję...',
  close: 'Zamknij',
  logoutFailed: 'Nie udało się wylogować. Sprawdź połączenie i spróbuj ponownie.',
  menu: 'Menu',
  privacy: 'Polityka prywatności',
  navigation: 'Nawigacja',
  disclaimer:
    'to nieoficjalna strona fanowska. Tibia i jej grafiki są własnością firmy CipSoft GmbH.',
};

const ENGLISH_LABELS: AppLabels = {
  boss: 'Boss',
  creature: 'Creature',
  login: 'Log in',
  logout: 'Log out',
  loggingOut: 'Logging out...',
  close: 'Close',
  logoutFailed: 'Could not log out. Check your connection and try again.',
  menu: 'Menu',
  privacy: 'Privacy policy',
  navigation: 'Navigation',
  disclaimer: 'is an unofficial fan site. Tibia and its artwork are the property of CipSoft GmbH.',
};
