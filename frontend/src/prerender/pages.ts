import { BOOSTED_BOSSES } from '../app/boostable-bosses/boosted-bosses.data';
import { buildAboutLabels } from '../app/about/about.labels';
import { CHARM_PLACES } from '../app/charm-places/charm-places.data';
import {
  SEO_ROUTE_PATHS,
  charmPlaceSeo,
  creatureSeo,
  huntingPlaceSeo,
  isIndexed,
  questSeo,
  resolveRouteSeo,
  type PageSeo,
} from '../app/core/seo-pages';
import { HUNTING_PLACES, type HuntingPlace } from '../app/hunting-places/hunting-places.data';
import {
  HUNTING_SPOTS,
  HUNTING_SPOTS_SOURCE,
  TEAMHUNTS,
  spotsForPlace,
  type HuntingSpot,
} from '../app/hunting-places/hunting-spots.data';
import { LOOT_ITEMS } from '../app/loot/loot.data';
import { buildPrivacyLabels } from '../app/privacy/privacy.labels';
import { QUESTS, type Quest } from '../app/quests/quests.data';
import {
  allCreatures,
  creatureResistanceEntries,
  type MergedCreature,
} from '../app/tibia/creature-index';
import { VOCATIONS } from '../app/tibia/vocation';
import { escapeHtml, facts, link, paragraph, section, table } from './html';

export interface PrerenderedPage {
  path: string;
  seo: PageSeo;
  content: string;
}

const creaturePath = (slug: string): string => `/creature/${slug.toLowerCase()}`;
const placePath = (id: string): string => `/hunting-places/${id}`;

function optional(value: string | number | undefined): string | undefined {
  return value === undefined ? undefined : escapeHtml(value);
}

function resistances(creature: MergedCreature): string {
  return creatureResistanceEntries(creature)
    .map(({ label, value }) => `${label} ${value > 0 ? '+' : ''}${value}%`)
    .join(', ');
}

const PLACE_COLUMNS = 5;

function spotRow(spot: HuntingSpot): string[] {
  return [
    spot.placeId ? link(placePath(spot.placeId), spot.name) : escapeHtml(spot.name),
    `${spot.level}+`,
    escapeHtml(spot.rawExp),
    escapeHtml(spot.loot),
    escapeHtml(spot.setup),
    escapeHtml(spot.city),
    escapeHtml((spot.creatures ?? []).join(', ')),
  ];
}

function huntingPlacesContent(): string {
  const groups = [...VOCATIONS, TEAMHUNTS].map((group) =>
    section(
      `Miejsca polowań: ${group}`,
      table(
        ['Miejsce', 'Poziom', 'Raw EXP/h', 'Loot/h', 'Czym bić', 'Miasto', 'Potwory'],
        HUNTING_SPOTS.filter((spot) => spot.group === group)
          .sort((first, second) => first.level - second.level)
          .map(spotRow),
      ),
    ),
  );
  const source = `<p class="app-window__body">Źródło rozpiski: <a href="${HUNTING_SPOTS_SOURCE.url}">${HUNTING_SPOTS_SOURCE.name}</a></p>`;
  return groups.join('') + section('Źródło', source);
}

function huntingPlaceContent(place: HuntingPlace): string {
  const monsters = place.monsters.map((monster) => [
    link(creaturePath(monster.slug), monster.name),
    escapeHtml(monster.health),
    escapeHtml(monster.experience),
    escapeHtml(monster.charmPoints),
  ]);
  return [
    section(
      'Poziom i profesja',
      table(
        ['Profesja', 'Poziom', 'Raw EXP/h', 'Loot/h', 'Czym bić'],
        spotsForPlace(place.id).map((spot) => [
          escapeHtml(spot.group),
          ...spotRow(spot).slice(1, PLACE_COLUMNS),
        ]),
      ),
    ),
    section(
      'Przygotowanie i drop',
      facts([
        ['Dostęp', place.premium ? 'Premium' : 'Free account'],
        ['Wymagane questy', escapeHtml(place.quests.map((quest) => quest.name).join(', '))],
        ['Imbuementy', escapeHtml(place.imbuements.map((item) => item.name).join(', '))],
        ['Wartościowy drop', escapeHtml(place.valuableDrop.join(', '))],
      ]),
    ),
    section('Potwory', table(['Potwór', 'HP', 'EXP', 'Charm points'], monsters)),
  ].join('');
}

function creatureContent(creature: MergedCreature): string {
  const places = creature.huntingPlaces.map((place) => link(placePath(place.id), place.name));
  return section(
    'Informacje',
    facts([
      ['Typ', creature.boss ? 'Boss' : 'Potwór'],
      ['Opis', optional(creature.shortDescription)],
      ['HP', optional(creature.health)],
      ['EXP', optional(creature.experience)],
      ['Charm points', optional(creature.charmPoints)],
      ['Poziom solo', optional(creature.soloLevel)],
      ['Poziom w grupie', optional(creature.groupLevel)],
      ['Gdzie występuje', optional(creature.location)],
      ['Dostęp', optional(creature.accessQuest)],
      ['Odporności', escapeHtml(resistances(creature))],
      ['Loot', escapeHtml((creature.loot ?? []).map((item) => item.name).join(', '))],
      ['Dropi też', escapeHtml(creature.droppedItems.map((item) => item.name).join(', '))],
      ['Miejsca polowań', places.join(', ')],
    ]),
  );
}

function aboutContent(): string {
  const labels = buildAboutLabels(true);
  const sections = labels.sections.map(({ title, text, links }) =>
    section(
      title,
      `${paragraph(text)}<ul>${links.map((item) => `<li>${link(item.path, item.label)}</li>`).join('')}</ul>`,
    ),
  );
  return [
    paragraph(labels.lead),
    ...sections,
    section(labels.dataTitle, paragraph(labels.data)),
    section(labels.legalTitle, paragraph(labels.legal)),
  ].join('');
}

function privacyContent(): string {
  return buildPrivacyLabels(true)
    .sections.map(({ title, paragraphs }) => section(title, paragraphs.map(paragraph).join('')))
    .join('');
}

function questLevelText(level: number | undefined): string {
  return level ? String(level) : 'brak';
}

function list(tag: 'ol' | 'ul', items: readonly string[]): string {
  return `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</${tag}>`;
}

function questContent(quest: Quest): string {
  const { guide } = quest;
  const dangers = (quest.dangers ?? []).map(({ name, slug }) =>
    slug ? link(creaturePath(slug), name) : escapeHtml(name),
  );
  return [
    guide ? section('Opis', paragraph(guide.description)) : '',
    section(
      'Informacje',
      facts([
        ['Wymagany poziom', questLevelText(quest.minLevel)],
        ['Zalecany poziom', questLevelText(quest.recommendedLevel)],
        ['Gdzie', escapeHtml(quest.places.join(', '))],
        ['Nagrody', escapeHtml(quest.rewards.join(', '))],
        ['Potwory', dangers.join(', ')],
      ]),
    ),
    guide?.requirements ? section('Co przygotować', list('ul', guide.requirements)) : '',
    guide ? section('Przebieg krok po kroku', list('ol', guide.steps)) : '',
  ].join('');
}

const LIST_CONTENT: Record<string, () => string> = {
  '/': aboutContent,
  '/about': aboutContent,
  '/privacy': privacyContent,
  '/hunting-places': huntingPlacesContent,
  '/boosted': () =>
    section(
      'Bossy',
      table(
        ['Boss', 'Poziom w grupie', 'Gdzie występuje'],
        BOOSTED_BOSSES.map((boss) => [
          link(creaturePath(boss.slug), boss.name),
          escapeHtml(boss.groupLevel),
          escapeHtml(boss.location),
        ]),
      ),
    ),
  '/charm-places': () =>
    section(
      'Lista',
      table(
        ['Potwór', 'Miejsce', 'Miasto', 'Poziom'],
        CHARM_PLACES.map((place) => [
          link(`/charm-places/${place.id}`, place.creatureName),
          escapeHtml(place.placeName),
          escapeHtml(place.city),
          `${place.minLevel}+`,
        ]),
      ),
    ),
  '/quests': () =>
    section(
      'Lista',
      table(
        ['Quest', 'Wymagany poziom', 'Zalecany poziom', 'Miasto', 'Nagrody'],
        QUESTS.map((quest) => [
          link(`/quests/${quest.id}`, quest.name),
          questLevelText(quest.minLevel),
          questLevelText(quest.recommendedLevel),
          escapeHtml(quest.cities.join(', ')),
          escapeHtml(quest.rewards.join(', ')),
        ]),
      ),
    ),
  '/loot': () =>
    section(
      'Lista',
      table(
        ['Item', 'Z jakich potworów'],
        LOOT_ITEMS.map((item) => [
          escapeHtml(item.name),
          item.droppedBy.map((ref) => link(creaturePath(ref.slug), ref.name)).join(', ') || '-',
        ]),
      ),
    ),
};

function page(path: string, seo: PageSeo, content: string): PrerenderedPage {
  return { path, seo, content: section(seo.title, paragraph(seo.description), 1) + content };
}

export function buildPages(): PrerenderedPage[] {
  return [
    ...SEO_ROUTE_PATHS.map((path) => {
      const seo = resolveRouteSeo(path);
      return isIndexed(seo)
        ? page(path, seo, LIST_CONTENT[path]?.() ?? '')
        : { path, seo, content: '' };
    }),
    ...HUNTING_PLACES.map((place) =>
      page(placePath(place.id), huntingPlaceSeo(place), huntingPlaceContent(place)),
    ),
    ...allCreatures.map((creature) =>
      page(creaturePath(creature.slug), creatureSeo(creature), creatureContent(creature)),
    ),
    ...CHARM_PLACES.map((place) =>
      page(
        `/charm-places/${place.id}`,
        charmPlaceSeo(place),
        section('Opis', paragraph(place.description)),
      ),
    ),
    ...QUESTS.map((quest) => page(`/quests/${quest.id}`, questSeo(quest), questContent(quest))),
  ];
}
