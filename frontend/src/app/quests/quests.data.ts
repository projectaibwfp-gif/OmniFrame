import { QUEST_GUIDES, type QuestGuide } from './quest-guides.data';
import questsJson from './quests.json';

export type QuestType = 'quest' | 'outfit' | 'start';
export type QuestPremium = 'yes' | 'no' | 'partial';

export interface QuestDanger {
  name: string;
  /** Tylko potwory, które mają u nas własną stronę. */
  slug?: string;
}

export interface Quest {
  id: string;
  name: string;
  /** Tytuł strony questa na TibiaWiki. */
  wiki: string;
  type: QuestType;
  /** 0 oznacza brak wymaganego poziomu. */
  minLevel: number;
  recommendedLevel?: number;
  premium: QuestPremium;
  cities: string[];
  places: string[];
  rewards: string[];
  rewardChoice?: boolean;
  dangers?: QuestDanger[];
  guide?: QuestGuide;
}

/** Fakty z API TibiaWiki, opisy i przebieg z `quest-guides.data.ts`. */
export const QUESTS: readonly Quest[] = (questsJson as Quest[]).map((quest) => ({
  ...quest,
  guide: QUEST_GUIDES[quest.id],
}));

export const QUEST_CITIES: readonly string[] = [
  ...new Set(QUESTS.flatMap((quest) => quest.cities)),
].sort();

/** Poziom, od którego quest ma sens: zalecany, a bez niego wymagany. */
export function questLevel(quest: Quest): number {
  return quest.recommendedLevel ?? quest.minLevel;
}
