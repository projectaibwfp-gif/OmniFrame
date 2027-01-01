import type { Locale } from './services/localization.service';

export interface NavItem {
  path: string;
  label: string;
  icon: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

interface LocalizedText {
  en: string;
  pl: string;
}

interface NavItemDefinition {
  path: string;
  label: LocalizedText;
  icon: string;
}

interface NavGroupDefinition {
  title: LocalizedText;
  adminOnly?: boolean;
  items: NavItemDefinition[];
}

const NAV_GROUPS: readonly NavGroupDefinition[] = [
  {
    title: { en: 'Character', pl: 'Postać' },
    items: [
      { path: '/profile', label: { en: 'Profile', pl: 'Profil' }, icon: 'profile' },
      {
        path: '/character',
        label: { en: 'Find character', pl: 'Wyszukaj postać' },
        icon: 'character',
      },
    ],
  },
  {
    title: { en: 'Hunting', pl: 'Polowanie' },
    items: [
      {
        path: '/hunting-places',
        label: { en: 'Hunting places', pl: 'Miejsca polowań' },
        icon: 'hunting-places',
      },
      {
        path: '/charm-places',
        label: { en: 'Charm places', pl: 'Charm places' },
        icon: 'charm-places',
      },
      { path: '/boosted', label: { en: 'Boosted', pl: 'Boosted' }, icon: 'boosted' },
      { path: '/loot', label: { en: 'Loot', pl: 'Loot' }, icon: 'loot' },
      { path: '/spells', label: { en: 'Spells', pl: 'Zaklęcia' }, icon: 'spells' },
      { path: '/quests', label: { en: 'Quests', pl: 'Questy' }, icon: 'quests' },
    ],
  },
  {
    title: { en: 'World', pl: 'Świat' },
    items: [
      { path: '/worlds', label: { en: 'Worlds', pl: 'Światy' }, icon: 'worlds' },
      {
        path: '/highscores-snapshots',
        label: { en: 'Highscores', pl: 'Highscores' },
        icon: 'highscores',
      },
      {
        path: '/killstatistics',
        label: { en: 'Killstatistics', pl: 'Killstatistics' },
        icon: 'killstatistics',
      },
      { path: '/houses', label: { en: 'Houses', pl: 'Domy' }, icon: 'houses' },
    ],
  },
  {
    title: { en: 'Tibia', pl: 'Tibia' },
    items: [
      { path: '/news', label: { en: 'News', pl: 'Aktualności' }, icon: 'news' },
      { path: '/fansites', label: { en: 'Fansites', pl: 'Fansite’y' }, icon: 'fansites' },
      { path: '/about', label: { en: 'About', pl: 'O projekcie' }, icon: 'about' },
    ],
  },
  {
    title: { en: 'Admin', pl: 'Administracja' },
    adminOnly: true,
    items: [
      { path: '/', label: { en: 'Dashboard', pl: 'Pulpit' }, icon: 'dashboard' },
      { path: '/users', label: { en: 'Users', pl: 'Użytkownicy' }, icon: 'users' },
    ],
  },
];

export function buildNavGroups(locale: Locale, isAdmin: boolean): NavGroup[] {
  return NAV_GROUPS.filter((group) => isAdmin || !group.adminOnly).map((group) => ({
    title: group.title[locale],
    items: group.items.map((item) => ({ ...item, label: item.label[locale] })),
  }));
}
