import { describe, expect, it } from 'vitest';
import { wikiUrl } from '../core/tibia-wiki';
import { findCreatureBySlug } from '../tibia/creature-index';
import { QUEST_GUIDES } from './quest-guides.data';
import { questLevel, QUESTS } from './quests.data';

describe('QUESTS', () => {
  it('has unique ids', () => {
    expect(new Set(QUESTS.map((quest) => quest.id)).size).toBe(QUESTS.length);
  });

  it('uses every written guide', () => {
    const questIds = new Set(QUESTS.map((quest) => quest.id));

    expect(Object.keys(QUEST_GUIDES).filter((id) => !questIds.has(id))).toEqual([]);
  });

  it('links only to creatures with their own page', () => {
    const broken = QUESTS.flatMap((quest) => quest.dangers ?? []).filter(
      (danger) => danger.slug && !findCreatureBySlug(danger.slug),
    );

    expect(broken).toEqual([]);
  });
});

describe('questLevel', () => {
  it('prefers the recommended level over the required one', () => {
    const quest = QUESTS.find(({ id }) => id === 'annihilator');

    expect(quest && questLevel(quest)).toBe(quest?.recommendedLevel);
    expect(quest && questLevel({ ...quest, recommendedLevel: undefined })).toBe(quest?.minLevel);
  });
});

describe('wikiUrl', () => {
  it('builds an address safe for titles with apostrophes and spaces', () => {
    expect(wikiUrl("Lion's Rock Quest")).toBe("https://tibia.fandom.com/wiki/Lion's_Rock_Quest");
  });
});
