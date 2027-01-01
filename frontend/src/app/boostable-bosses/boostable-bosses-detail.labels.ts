export interface BoostedDetailLabels {
  back: string;
  kind: string;
  accessQuest: string;
  location: string;
  soloLevel: string;
  groupLevel: string;
  attackStyle: string;
  resistances: string;
  loot: string;
  lootChance: string;
  item: string;
  notes: string;
  save: string;
  saving: string;
  noDetails: string;
  boss: string;
  creature: string;
  progress: string;
  firstTime: string;
  completed: string;
  saveError: string;
  saveSuccess: string;
  noMainCharacter: string;
  viewCreaturePage: string;
}

const POLISH_LABELS: BoostedDetailLabels = {
  back: '← Wróć do boosted',
  kind: 'Typ',
  accessQuest: 'Quest dostępowy',
  location: 'Gdzie występuje',
  soloLevel: 'Poziom solo',
  groupLevel: 'Poziom w grupie',
  attackStyle: 'Jak atakuje',
  resistances: 'Odporności',
  loot: 'Loot',
  lootChance: 'Szansa',
  item: 'Item',
  notes: 'Uwagi',
  save: 'Zapisz',
  saving: 'Zapisuję...',
  noDetails: 'Nie mamy jeszcze opisu tego potwora.',
  boss: 'Boss',
  creature: 'Potwór',
  progress: 'Status postaci',
  firstTime: 'Pierwszy raz',
  completed: 'Już robione',
  saveError: 'Nie udało się zapisać statusu.',
  saveSuccess: 'Status zapisany.',
  noMainCharacter: 'Najpierw ustaw główną postać w profilu.',
  viewCreaturePage: 'Pełna strona potwora →',
};

const ENGLISH_LABELS: BoostedDetailLabels = {
  back: '← Back to boosted',
  kind: 'Type',
  accessQuest: 'Access quest',
  location: 'Where it spawns',
  soloLevel: 'Solo level',
  groupLevel: 'Group level',
  attackStyle: 'Attack style',
  resistances: 'Resistances',
  loot: 'Loot',
  lootChance: 'Chance',
  item: 'Item',
  notes: 'Notes',
  save: 'Save',
  saving: 'Saving...',
  noDetails: 'We have no description of this creature yet.',
  boss: 'Boss',
  creature: 'Creature',
  progress: 'Character status',
  firstTime: 'First time',
  completed: 'Already done',
  saveError: 'Could not save status.',
  saveSuccess: 'Status saved.',
  noMainCharacter: 'Link your main character first in profile.',
  viewCreaturePage: 'Full creature page →',
};

export function buildBoostedDetailLabels(isPl: boolean): BoostedDetailLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
