export interface CreatureDetailLabels {
  back: string;
  kind: string;
  item: string;
  lootChance: string;
  notes: string;
  place: string;
  level: string;
  health: string;
  experience: string;
  charmPoints: string;
  boss: string;
  creature: string;
  resistances: string;
  attackStyle: string;
  loot: string;
  location: string;
  accessQuest: string;
  soloLevel: string;
  groupLevel: string;
  droppedItems: string;
  huntingPlaces: string;
  marketValue: string;
  notFound: string;
  notFoundAction: string;
}

const POLISH_LABELS: CreatureDetailLabels = {
  back: '← Wróć do boosted',
  kind: 'Typ',
  item: 'Item',
  lootChance: 'Szansa',
  notes: 'Uwagi',
  place: 'Miejsce',
  level: 'Poziom',
  health: 'HP',
  experience: 'EXP',
  charmPoints: 'Charm points',
  boss: 'Boss',
  creature: 'Potwór',
  resistances: 'Odporności',
  attackStyle: 'Jak atakuje',
  loot: 'Loot',
  location: 'Gdzie występuje',
  accessQuest: 'Quest dostępowy',
  soloLevel: 'Poziom solo',
  groupLevel: 'Poziom w grupie',
  droppedItems: 'Dropi też',
  huntingPlaces: 'Miejsca polowań',
  marketValue: 'Cena',
  notFound: 'Nie znaleziono potwora.',
  notFoundAction: 'Wróć do listy',
};

const ENGLISH_LABELS: CreatureDetailLabels = {
  back: '← Back to boosted',
  kind: 'Type',
  item: 'Item',
  lootChance: 'Chance',
  notes: 'Notes',
  place: 'Place',
  level: 'Level',
  health: 'HP',
  experience: 'EXP',
  charmPoints: 'Charm points',
  boss: 'Boss',
  creature: 'Creature',
  resistances: 'Resistances',
  attackStyle: 'Attack style',
  loot: 'Loot',
  location: 'Where it spawns',
  accessQuest: 'Access quest',
  soloLevel: 'Solo level',
  groupLevel: 'Group level',
  droppedItems: 'Also drops',
  huntingPlaces: 'Hunting places',
  marketValue: 'Market value',
  notFound: 'Creature not found.',
  notFoundAction: 'Back to list',
};

export function buildCreatureDetailLabels(isPl: boolean): CreatureDetailLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
