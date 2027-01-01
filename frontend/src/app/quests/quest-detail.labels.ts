import type { QuestPremium } from './quests.data';

export interface QuestDetailLabels {
  back: string;
  notFound: string;
  notFoundAction: string;
  level: string;
  recommended: string;
  noLevel: string;
  premiumLabel: string;
  premium: Record<QuestPremium, string>;
  places: string;
  rewards: string;
  rewardChoice: string;
  requirements: string;
  steps: string;
  dangers: string;
  noGuide: string;
  source: string;
}

const POLISH_LABELS: QuestDetailLabels = {
  back: '← Wróć do listy',
  notFound: 'Nie znaleziono questa',
  notFoundAction: 'Wróć do listy',
  level: 'Wymagany poziom',
  recommended: 'Zalecany poziom',
  noLevel: 'brak',
  premiumLabel: 'Premium',
  premium: { yes: 'tak', no: 'nie', partial: 'częściowo' },
  places: 'Gdzie',
  rewards: 'Nagrody',
  rewardChoice: 'Część nagród jest do wyboru.',
  requirements: 'Co przygotować',
  steps: 'Przebieg krok po kroku',
  dangers: 'Potwory po drodze',
  noGuide: 'Ten quest nie ma jeszcze u nas opisu krok po kroku. Pełny przebieg (po angielsku):',
  source: 'Mapy, dialogi i szczegóły (po angielsku):',
};

const ENGLISH_LABELS: QuestDetailLabels = {
  back: '← Back to list',
  notFound: 'Quest not found',
  notFoundAction: 'Back to list',
  level: 'Required level',
  recommended: 'Recommended level',
  noLevel: 'none',
  premiumLabel: 'Premium',
  premium: { yes: 'yes', no: 'no', partial: 'partly' },
  places: 'Where',
  rewards: 'Rewards',
  rewardChoice: 'Some of the rewards are a choice.',
  requirements: 'What to prepare',
  steps: 'Step by step',
  dangers: 'Creatures on the way',
  noGuide: 'This quest has no step by step guide here yet. Full walkthrough:',
  source: 'Maps, dialogues and details:',
};

export function buildQuestDetailLabels(isPl: boolean): QuestDetailLabels {
  return isPl ? POLISH_LABELS : ENGLISH_LABELS;
}
