export interface PrivacySection {
  title: string;
  paragraphs: string[];
}

export interface PrivacyLabels {
  title: string;
  sections: PrivacySection[];
  contactTitle: string;
  contact: string;
  contactLink: string;
}

export const PRIVACY_CONTACT_URL = 'https://github.com/projectaibwfp-gif/OmniFrame/issues';

const POLISH_LABELS: PrivacyLabels = {
  title: 'Polityka prywatności',
  sections: [
    {
      title: 'Bez logowania',
      paragraphs: [
        'Większość stron działa bez konta i nie zapisuje w bazie żadnych danych o Tobie.',
        'W przeglądarce zapamiętujemy tylko wybrany motyw.',
      ],
    },
    {
      title: 'Po zalogowaniu kontem Google',
      paragraphs: [
        'Zapisujemy to, co przekazuje Google: identyfikator konta, e-mail, imię i nazwisko, zdjęcie i język. Do tego datę rejestracji i ostatniego logowania.',
        'W profilu możesz dobrowolnie dodać telefon, datę urodzenia, opis i główną postać. Zapisujemy też postęp bossów, postacie, których szukasz, oraz kod polecenia użyty przy rejestracji.',
        'Używamy tych danych do logowania i działania profilu. Nie sprzedajemy ich.',
      ],
    },
    {
      title: 'Ciasteczka',
      paragraphs: [
        'Używamy tylko ciasteczek potrzebnych do logowania: omniframe.session, omniframe.refresh i omniframe.oauth_state. Przeglądarka pamięta też, że trwa sesja. Nie ma tu reklam ani statystyk odwiedzin.',
      ],
    },
    {
      title: 'Kto jeszcze widzi dane',
      paragraphs: [
        'Strona działa na serwerach Vercel, a baza danych w Neon. Logowanie obsługuje Google.',
        'Grafiki potworów pobierasz z tibia.com, a mapy z tibiamaps.io i tibiamaps.github.io, więc te strony widzą Twój adres IP.',
        'Dane o postaciach, światach i domach są publiczne i pochodzą z TibiaData.',
      ],
    },
    {
      title: 'Twoje prawa',
      paragraphs: [
        'Możesz poprosić o wgląd w swoje dane, ich poprawienie albo usunięcie razem z kontem. Dane trzymamy, dopóki masz konto.',
        'Masz też prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.',
      ],
    },
  ],
  contactTitle: 'Kontakt',
  contact:
    'W sprawie swoich danych napisz przez zgłoszenie na GitHubie. Jest publiczne, więc nie podawaj w nim danych osobowych.',
  contactLink: 'Otwórz zgłoszenia',
};

const ENGLISH_LABELS: PrivacyLabels = {
  title: 'Privacy policy',
  sections: [
    {
      title: 'Without logging in',
      paragraphs: [
        'Most pages work without an account and store no data about you in our database.',
        'Your browser only remembers the theme you chose.',
      ],
    },
    {
      title: 'After logging in with Google',
      paragraphs: [
        'We store what Google passes on: account identifier, e-mail, name, picture and language, plus the dates you registered and last logged in.',
        'In your profile you may add a phone number, date of birth, description and main character. We also store boss progress, the characters you look up and the referral code used at registration.',
        'We use this data for login and your profile. We do not sell it.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'We only use cookies needed for login: omniframe.session, omniframe.refresh and omniframe.oauth_state. Your browser also remembers that a session is active. There are no ads and no visit statistics.',
      ],
    },
    {
      title: 'Who else sees the data',
      paragraphs: [
        'The site runs on Vercel and the database on Neon. Login is handled by Google.',
        'Creature images load from tibia.com and maps from tibiamaps.io and tibiamaps.github.io, so those sites see your IP address.',
        'Character, world and house data is public and comes from TibiaData.',
      ],
    },
    {
      title: 'Your rights',
      paragraphs: [
        'You can ask to see, correct or delete your data together with your account. We keep it for as long as you have an account.',
        'You can also file a complaint with your data protection authority.',
      ],
    },
  ],
  contactTitle: 'Contact',
  contact:
    'For questions about your data, open an issue on GitHub. Issues are public, so do not include personal data.',
  contactLink: 'Open issues',
};

export function buildPrivacyLabels(isPl: boolean): PrivacyLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
