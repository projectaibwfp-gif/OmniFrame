import type { LootCategory } from './loot.data';

export interface LootLabels {
  title: string;
  intro: string;
  searchPlaceholder: string;
  all: string;
  categoryLabel: string;
  membersOnly: string;
  freeAndMembers: string;
  clearFilters: string;
  found: string;
  name: string;
  marketValue: string;
  sources: string;
  stackable: string;
  access: string;
  yes: string;
  no: string;
  pagination: string;
  previous: string;
  next: string;
  emptyTitle: string;
}

export const CATEGORY_LABELS: Record<LootCategory, { pl: string; en: string }> = {
  weapons: { pl: 'Bronie', en: 'Weapons' },
  armor: { pl: 'Pancerze', en: 'Armor' },
  helmets: { pl: 'Hełmy', en: 'Helmets' },
  legs: { pl: 'Legi', en: 'Legs' },
  boots: { pl: 'Buty', en: 'Boots' },
  accessories: { pl: 'Akcesoria', en: 'Accessories' },
  runes: { pl: 'Runy', en: 'Runes' },
  'creature-products': { pl: 'Produkty potworów', en: 'Creature products' },
  valuables: { pl: 'Kosztowności', en: 'Valuables' },
};

const POLISH_LABELS: LootLabels = {
  title: 'Loot',
  intro:
    'Z czego leci item i ile mniej więcej kosztuje. Ceny są orientacyjne, każdy świat ma inne.',
  searchPlaceholder: 'Szukaj itemu lub potwora...',
  all: 'wszystkie',
  categoryLabel: 'Kategoria',
  membersOnly: 'Tylko premium',
  freeAndMembers: 'Free i premium',
  clearFilters: 'Wyczyść',
  found: 'Wyniki',
  name: 'Nazwa',
  marketValue: 'Cena',
  sources: 'Źródła',
  stackable: 'Stackowalny',
  access: 'Dostęp',
  yes: 'Tak',
  no: 'Nie',
  pagination: 'Stronicowanie lootu',
  previous: 'Poprzednia',
  next: 'Następna',
  emptyTitle: 'Brak itemów dla tych filtrów.',
};

const ENGLISH_LABELS: LootLabels = {
  title: 'Loot',
  intro:
    'What drops an item and roughly how much it costs. Prices are estimates, each world differs.',
  searchPlaceholder: 'Search item or creature...',
  all: 'all',
  categoryLabel: 'Category',
  membersOnly: 'Premium only',
  freeAndMembers: 'Free and premium',
  clearFilters: 'Clear',
  found: 'Results',
  name: 'Name',
  marketValue: 'Price',
  sources: 'Sources',
  stackable: 'Stackable',
  access: 'Access',
  yes: 'Yes',
  no: 'No',
  pagination: 'Loot pages',
  previous: 'Previous',
  next: 'Next',
  emptyTitle: 'No items for these filters.',
};

export function buildLootLabels(isPl: boolean): LootLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
