export interface AboutLabels {
  lead: string;
  sections: { title: string; text: string; links: { path: string; label: string }[] }[];
  dataTitle: string;
  data: string;
  legalTitle: string;
  legal: string;
}

const POLISH_LABELS: AboutLabels = {
  lead: 'Nieoficjalny portal dla graczy Tibii. Zbiera w jednym miejscu rzeczy, których szukasz przed huntem: miejsca polowań, boosty, questy, statystyki światów i postaci.',
  sections: [
    {
      title: 'Polowanie',
      text: 'Gdzie iść na swoim poziomie, czym bić i co z tego jest.',
      links: [
        { path: '/hunting-places', label: 'Miejsca polowań' },
        { path: '/charm-places', label: 'Charm places' },
        { path: '/boosted', label: 'Boosted boss i creature' },
        { path: '/loot', label: 'Loot' },
        { path: '/spells', label: 'Zaklęcia' },
        { path: '/quests', label: 'Questy' },
      ],
    },
    {
      title: 'Świat',
      text: 'Kto jest online, co padło i które domy są wolne.',
      links: [
        { path: '/worlds', label: 'Światy' },
        { path: '/killstatistics', label: 'Killstatistics' },
        { path: '/houses', label: 'Domy' },
        { path: '/news', label: 'Aktualności' },
      ],
    },
    {
      title: 'Po zalogowaniu',
      text: 'Profil z główną postacią, wyszukiwarka postaci i highscores.',
      links: [
        { path: '/character', label: 'Wyszukaj postać' },
        { path: '/highscores-snapshots', label: 'Highscores' },
      ],
    },
  ],
  dataTitle: 'Skąd są dane',
  data: 'Newsy, światy, domy, zaklęcia i postacie pochodzą z TibiaData. Rozpiska miejsc polowań opiera się na TibiaPal i Tibiaroute, a questy, miasta i część potworów na TibiaWiki (CC BY-SA).',
  legalTitle: 'Prawa',
  legal:
    'OmniFrame nie jest powiązany z firmą CipSoft GmbH. Tibia, jej nazwy i grafiki są własnością CipSoft GmbH.',
};

const ENGLISH_LABELS: AboutLabels = {
  lead: 'An unofficial portal for Tibia players. It keeps what you look for before a hunt in one place: hunting places, boosts, quests, world and character statistics.',
  sections: [
    {
      title: 'Hunting',
      text: 'Where to go at your level, what to use and what you get from it.',
      links: [
        { path: '/hunting-places', label: 'Hunting places' },
        { path: '/charm-places', label: 'Charm places' },
        { path: '/boosted', label: 'Boosted boss and creature' },
        { path: '/loot', label: 'Loot' },
        { path: '/spells', label: 'Spells' },
        { path: '/quests', label: 'Quests' },
      ],
    },
    {
      title: 'World',
      text: 'Who is online, what was killed and which houses are free.',
      links: [
        { path: '/worlds', label: 'Worlds' },
        { path: '/killstatistics', label: 'Kill statistics' },
        { path: '/houses', label: 'Houses' },
        { path: '/news', label: 'News' },
      ],
    },
    {
      title: 'After logging in',
      text: 'A profile with your main character, character lookup and highscores.',
      links: [
        { path: '/character', label: 'Look up a character' },
        { path: '/highscores-snapshots', label: 'Highscores' },
      ],
    },
  ],
  dataTitle: 'Where the data comes from',
  data: 'News, worlds, houses, spells and characters come from TibiaData. The hunting places list is based on TibiaPal and Tibiaroute; quests, cities and some creatures on TibiaWiki (CC BY-SA).',
  legalTitle: 'Legal',
  legal:
    'OmniFrame is not affiliated with CipSoft GmbH. Tibia, its names and graphics are the property of CipSoft GmbH.',
};

export function buildAboutLabels(isPl: boolean): AboutLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
