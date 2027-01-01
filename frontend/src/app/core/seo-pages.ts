import { APP_BASE_URL, APP_DISPLAY_NAME } from '@shared/runtime-config';

type SchemaType = 'WebSite' | 'CollectionPage' | 'WebPage' | 'AboutPage';

export interface PageSeo {
  title: string;
  description: string;
  robots?: string;
  schemaType?: SchemaType;
  /** Adres kanoniczny, gdy ta sama treść jest dostępna pod kilkoma adresami. */
  canonicalPath?: string;
}

export const INDEX_ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1';
export const PRIVATE_ROBOTS = 'noindex,nofollow';
export const SHARE_IMAGE_PATH = '/apple-touch-icon.png';

export const DEFAULT_SEO: PageSeo = {
  title: `${APP_DISPLAY_NAME} - narzędzia i baza wiedzy dla graczy Tibii`,
  description:
    'Miejsca polowań, boosted boss i creature, questy, loot, zaklęcia i statystyki światów Tibii w jednym miejscu.',
};

const SEO_BY_ROUTE: Record<string, PageSeo> = {
  '/': { ...DEFAULT_SEO, schemaType: 'WebSite' },
  '/about': {
    title: `O projekcie ${APP_DISPLAY_NAME} - portal dla graczy Tibii`,
    description: `Co znajdziesz w ${APP_DISPLAY_NAME}, skąd pochodzą dane i czym jest ten nieoficjalny portal o Tibii.`,
    schemaType: 'AboutPage',
  },
  '/privacy': {
    title: `Polityka prywatności - ${APP_DISPLAY_NAME}`,
    description: `Jakie dane zapisuje ${APP_DISPLAY_NAME}, po co i jak je usunąć.`,
  },
  '/news': {
    title: 'Tibia news - aktualności i zmiany w grze',
    description:
      'Najnowsze wiadomości z Tibii: aktualizacje, eventy i poprawki, z wyszukiwarką i podziałem na kategorie.',
    schemaType: 'CollectionPage',
  },
  '/boosted': {
    title: 'Boosted boss i boosted creature dzisiaj - Tibia',
    description:
      'Dzisiejszy boosted boss i boosted creature w Tibii oraz lista bossów z odpornościami, lootem i dostępem.',
    schemaType: 'CollectionPage',
  },
  '/hunting-places': {
    title: 'Tibia hunting places - miejsca polowań według poziomu i profesji',
    description:
      'Gdzie expić w Tibii: miejsca polowań dla Knighta, Paladina, Druida, Sorcerera, Monka i teamhuntów z raw EXP, lootem i bronią.',
    schemaType: 'CollectionPage',
  },
  '/charm-places': {
    title: 'Tibia charm places - gdzie robić bestiariusz',
    description:
      'Miejsca do robienia bestiariusza i charm points w Tibii z mapą, miastem i zalecanym poziomem.',
    schemaType: 'CollectionPage',
  },
  '/quests': {
    title: 'Questy w Tibii - poziom, nagrody i przebieg',
    description:
      'Lista questów w Tibii: wymagany i zalecany poziom, nagrody, potwory i opis krok po kroku, m.in. Annihilator, Pits of Inferno i Inquisition.',
    schemaType: 'CollectionPage',
  },
  '/loot': {
    title: 'Tibia loot - z jakich potworów lecą itemy',
    description: 'Wyszukiwarka lootu w Tibii: sprawdź, z jakiego potwora leci dany item.',
    schemaType: 'CollectionPage',
  },
  '/killstatistics': {
    title: 'Tibia kill statistics - co padło na Twoim świecie',
    description:
      'Statystyki zabitych potworów i bossów na światach Tibii z ostatniego dnia i tygodnia.',
    schemaType: 'CollectionPage',
  },
  '/worlds': {
    title: 'Światy Tibii - gracze online, typ PvP i lokalizacja',
    description:
      'Lista światów Tibii: ilu graczy jest online, typ PvP, lokalizacja serwera i ochrona BattlEye.',
    schemaType: 'CollectionPage',
  },
  '/spells': {
    title: 'Zaklęcia i runy w Tibii - poziom, mana, formuły',
    description: 'Wszystkie zaklęcia i runy w Tibii z wymaganym poziomem, maną i formułą.',
    schemaType: 'CollectionPage',
  },
  '/houses': {
    title: 'Domy i guildhalle w Tibii - wolne domy według miasta',
    description: 'Domy i guildhalle na światach Tibii: rozmiar, czynsz i aukcje w każdym mieście.',
    schemaType: 'CollectionPage',
  },
  '/fansites': {
    title: 'Fansite’y Tibii - promowane i wspierane strony',
    description: 'Lista oficjalnie promowanych i wspieranych fansite’ów Tibii z językami.',
    schemaType: 'CollectionPage',
  },
  '/login': {
    title: `Logowanie - ${APP_DISPLAY_NAME}`,
    description: `Zaloguj się do ${APP_DISPLAY_NAME} kontem Google.`,
    robots: PRIVATE_ROBOTS,
  },
  '/profile': {
    title: `Profil - ${APP_DISPLAY_NAME}`,
    description: 'Twój profil i główna postać.',
    robots: PRIVATE_ROBOTS,
  },
  '/users': {
    title: `Użytkownicy - ${APP_DISPLAY_NAME}`,
    description: 'Lista kont.',
    robots: PRIVATE_ROBOTS,
  },
  '/character': {
    title: `Wyszukiwarka postaci - ${APP_DISPLAY_NAME}`,
    description: 'Wyszukiwarka postaci dostępna po zalogowaniu.',
    robots: PRIVATE_ROBOTS,
  },
  '/highscores-snapshots': {
    title: `Highscores - ${APP_DISPLAY_NAME}`,
    description: 'Historia highscores dostępna po zalogowaniu.',
    robots: PRIVATE_ROBOTS,
  },
};

const SEO_REWARDS = 4;

export const SEO_ROUTE_PATHS: readonly string[] = Object.keys(SEO_BY_ROUTE);

export function resolveRouteSeo(path: string): PageSeo {
  return SEO_BY_ROUTE[path] ?? DEFAULT_SEO;
}

export function isIndexed(page: PageSeo): boolean {
  return page.robots !== PRIVATE_ROBOTS;
}

export function huntingPlaceSeo(place: {
  id: string;
  name: string;
  monsters: readonly { name: string }[];
}): PageSeo {
  const monsters = place.monsters.map((monster) => monster.name).join(', ');
  return {
    title: `${place.name} - hunting place w Tibii: poziom, EXP, mapa`,
    description: `${place.name} w Tibii: od jakiego poziomu iść, czym bić, mapa z trasą, imbuementy i odporności. Potwory: ${monsters}.`,
    canonicalPath: `/hunting-places/${place.id}`,
  };
}

export function charmPlaceSeo(place: {
  id: string;
  creatureName: string;
  placeName: string;
  city: string;
}): PageSeo {
  return {
    title: `${place.creatureName} - gdzie robić charm w Tibii (${place.placeName})`,
    description: `${place.creatureName} do bestiariusza: ${place.placeName}, miasto ${place.city}. Zalecany poziom, profesje i mapa.`,
    canonicalPath: `/charm-places/${place.id}`,
  };
}

export function questSeo(quest: {
  id: string;
  name: string;
  minLevel: number;
  recommendedLevel?: number;
  rewards: readonly string[];
}): PageSeo {
  const level = quest.recommendedLevel ?? quest.minLevel;
  const levelText = level > 0 ? `zalecany poziom ${level}, ` : '';
  const rewards = quest.rewards.slice(0, SEO_REWARDS).join(', ');
  return {
    title: `${quest.name} - quest w Tibii: poziom, nagrody, przebieg`,
    description: `${quest.name} w Tibii: ${levelText}co przygotować i jak zrobić questa.${rewards ? ` Nagrody: ${rewards}.` : ''}`,
    canonicalPath: `/quests/${quest.id}`,
  };
}

export function creatureSeo(creature: { name: string; slug: string; boss: boolean }): PageSeo {
  return {
    title: `${creature.name} - ${creature.boss ? 'boss' : 'potwór'} w Tibii: odporności, loot, gdzie występuje`,
    description: `${creature.name} w Tibii: HP, EXP, odporności na żywioły, loot i miejsca, w których występuje.`,
    canonicalPath: `/creature/${creature.slug.toLowerCase()}`,
  };
}

export function worldSeo(name: string): PageSeo {
  return {
    title: `${name} - świat Tibii: gracze online i typ PvP`,
    description: `Świat ${name} w Tibii: kto jest teraz online, typ PvP, lokalizacja, BattlEye i misje świata.`,
  };
}

export function spellSeo(name: string): PageSeo {
  return {
    title: `${name} - zaklęcie w Tibii: formuła, mana i poziom`,
    description: `${name} w Tibii: formuła, koszt many, wymagany poziom, cooldown i profesje.`,
  };
}

export function houseSeo(name: string, world: string): PageSeo {
  return {
    title: `${name} (${world}) - dom w Tibii`,
    description: `${name} na świecie ${world} w Tibii: rozmiar, łóżka, czynsz i stan aukcji.`,
  };
}

export function guildSeo(name: string): PageSeo {
  return {
    title: `${name} - gildia w Tibii`,
    description: `Gildia ${name} w Tibii: członkowie, rangi, świat i guildhalle.`,
  };
}

export function canonicalUrl(path: string): string {
  return `${APP_BASE_URL}${encodeURI(path)}`;
}

export function structuredData(page: PageSeo, path: string): Record<string, unknown> {
  const url = canonicalUrl(page.canonicalPath ?? path);
  return {
    '@context': 'https://schema.org',
    '@type': page.schemaType ?? 'WebPage',
    name: page.title,
    description: page.description,
    url,
    inLanguage: 'pl',
    isAccessibleForFree: true,
    about: { '@type': 'VideoGame', name: 'Tibia', url: 'https://www.tibia.com' },
    publisher: { '@type': 'Organization', name: APP_DISPLAY_NAME, url: APP_BASE_URL },
  };
}
