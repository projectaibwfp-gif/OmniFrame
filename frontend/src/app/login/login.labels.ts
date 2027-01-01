export interface LoginFeature {
  icon: string;
  title: string;
  text: string;
}

export interface LoginLabels {
  audience: string;
  welcome: string;
  intro: string;
  features: LoginFeature[];
  heading: string;
  note: string;
  signingIn: string;
  retry: string;
  browse: string;
}

const POLISH_LABELS: LoginLabels = {
  audience: 'Portal dla graczy Tibii',
  welcome: 'Witaj w',
  intro: 'Sprawdzaj postacie, wybieraj expowiska i śledź boosty w jednym miejscu.',
  features: [
    { icon: 'character', title: 'Sprawdzaj postacie', text: 'Poziom, profesja, świat i EXP' },
    {
      icon: 'hunting-places',
      title: 'Znajduj swoje miejsce',
      text: 'Hunting places, questy i charm places',
    },
    { icon: 'boosted', title: 'Bądź na bieżąco', text: 'Boosty i najnowsze wiadomości z Tibii' },
  ],
  heading: 'Zaloguj się, aby wejść do portalu',
  note: 'Logowanie przez konto Google. Nie podajesz tu hasła ani danych konta Tibii.',
  signingIn: 'Trwa logowanie...',
  retry: 'Spróbuj ponownie',
  browse: 'Przeglądaj bez logowania',
};

const ENGLISH_LABELS: LoginLabels = {
  audience: 'For Tibia players',
  welcome: 'Welcome to',
  intro: 'Look up characters, pick hunting places and follow boosts in one place.',
  features: [
    { icon: 'character', title: 'Look up characters', text: 'Level, vocation, world and EXP' },
    {
      icon: 'hunting-places',
      title: 'Find your spot',
      text: 'Hunting places, quests and charm places',
    },
    { icon: 'boosted', title: 'Stay up to date', text: 'Boosts and the latest Tibia news' },
  ],
  heading: 'Log in to enter the portal',
  note: 'Log in with a Google account. No password or Tibia account data is needed here.',
  signingIn: 'Logging in...',
  retry: 'Try again',
  browse: 'Browse without logging in',
};

export function buildLoginLabels(isPl: boolean): LoginLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
