import { ADSENSE_PUBLISHER_ID, APP_BASE_URL, APP_DISPLAY_NAME } from '@shared/runtime-config';
import {
  DEFAULT_SEO,
  INDEX_ROBOTS,
  SHARE_IMAGE_PATH,
  canonicalUrl,
  isIndexed,
  structuredData,
  type PageSeo,
} from '../app/core/seo-pages';
import { HUNTING_SPOTS, HUNTING_SPOTS_SOURCE } from '../app/hunting-places/hunting-spots.data';
import { allCreatures, creatureResistanceEntries } from '../app/tibia/creature-index';
import { escapeHtml } from './html';
import { buildPages, type PrerenderedPage } from './pages';

export interface GeneratedFile {
  path: string;
  content: string;
}

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*<!-- seo:end -->/;
const APP_ROOT = '<app-root></app-root>';
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Amazonbot',
  'CCBot',
  'DuckAssistBot',
  'meta-externalagent',
  'MistralAI-User',
];

/** Bez ścieżki powstaje szablon dla stron z danymi na żywo: adres kanoniczny dopisuje aplikacja. */
function renderHead(seo: PageSeo, path?: string): string {
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const url = path && escapeHtml(canonicalUrl(seo.canonicalPath ?? path));
  const data = path ? JSON.stringify(structuredData(seo, path)).replaceAll('<', '\\u003c') : '';
  const adsense = ADSENSE_PUBLISHER_ID
    ? `<meta name="google-adsense-account" content="ca-${ADSENSE_PUBLISHER_ID}" />`
    : '';
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${seo.robots ?? INDEX_ROBOTS}" />
    ${url ? `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />` : ''}
    <meta property="og:site_name" content="${APP_DISPLAY_NAME}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pl_PL" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${APP_BASE_URL}${SHARE_IMAGE_PATH}" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json" id="omniframe-structured-data">${data}</script>${adsense}`;
}

function renderPage(
  template: string,
  { path, seo, content }: Omit<PrerenderedPage, 'path'> & { path?: string },
): string {
  const root = content
    ? `<app-root><main class="app-page app-prerendered">${content}</main></app-root>`
    : APP_ROOT;
  // Funkcje zamiast tekstu, bo `$` w treści ma w `replace` specjalne znaczenie.
  return template.replace(SEO_BLOCK, () => renderHead(seo, path)).replace(APP_ROOT, () => root);
}

function sitemap(pages: readonly PrerenderedPage[]): string {
  const urls = pages
    .map(({ path }) => `  <url><loc>${escapeHtml(canonicalUrl(path))}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robots(): string {
  const agents = ['*', ...AI_BOTS].map((agent) => `User-agent: ${agent}`).join('\n');
  return `${agents}\nAllow: /\n\nSitemap: ${APP_BASE_URL}/sitemap.xml\n`;
}

function llms(pages: readonly PrerenderedPage[]): string {
  const sections = pages
    .filter(({ path }) => !path.slice(1).includes('/'))
    .map(({ path, seo }) => `- [${seo.title}](${canonicalUrl(path)}): ${seo.description}`);
  return [
    `# ${APP_DISPLAY_NAME}`,
    `> ${DEFAULT_SEO.description}`,
    `Nieoficjalny portal dla graczy gry Tibia (CipSoft GmbH). Treść po polsku, nazwy z gry po angielsku. Newsy, światy, domy i zaklęcia pochodzą z TibiaData, rozpiska miejsc polowań z ${HUNTING_SPOTS_SOURCE.name} (${HUNTING_SPOTS_SOURCE.url}).`,
    '## Strony',
    sections.join('\n'),
    '## Pełne dane w jednym pliku',
    `- [Miejsca polowań i potwory](${APP_BASE_URL}/llms-full.txt): poziom, raw EXP, loot, odporności`,
    '',
  ].join('\n\n');
}

function markdownRow(cells: readonly unknown[]): string {
  return `| ${cells.map((cell) => String(cell ?? '-').replaceAll('|', '/')).join(' | ')} |`;
}

function markdownTable(headers: readonly string[], rows: readonly (readonly unknown[])[]): string {
  return [headers, headers.map(() => '---'), ...rows].map(markdownRow).join('\n');
}

function llmsFull(): string {
  const spots = HUNTING_SPOTS.map((spot) => [
    spot.group,
    spot.level,
    spot.name,
    spot.rawExp,
    spot.loot,
    spot.setup,
  ]);
  const creatures = allCreatures
    .filter((creature) => creature.health !== undefined)
    .map((creature) => [
      creature.name,
      creature.health,
      creature.experience,
      creatureResistanceEntries(creature)
        .map(({ label, value }) => `${label} ${value}%`)
        .join(', '),
      creature.huntingPlaces.map((place) => place.name).join(', '),
    ]);
  return [
    `# ${APP_DISPLAY_NAME}: miejsca polowań i potwory w Tibii`,
    `Źródło rozpiski miejsc polowań: ${HUNTING_SPOTS_SOURCE.name}, ${HUNTING_SPOTS_SOURCE.url}`,
    '## Miejsca polowań',
    markdownTable(['Profesja', 'Od poziomu', 'Miejsce', 'Raw EXP/h', 'Loot/h', 'Czym bić'], spots),
    '## Potwory',
    'Wartość ujemna oznacza, że potwór dostaje mniej obrażeń od danego żywiołu.',
    markdownTable(['Potwór', 'HP', 'EXP', 'Odporności', 'Gdzie'], creatures),
    '',
  ].join('\n\n');
}

/** Wszystkie pliki, które po zbudowaniu aplikacji trafiają do katalogu `dist`. */
export function buildFiles(template: string): GeneratedFile[] {
  const pages = buildPages();
  const indexed = pages.filter(({ seo }) => isIndexed(seo));
  const files: GeneratedFile[] = [
    {
      path: 'app.html',
      content: renderPage(template, { seo: DEFAULT_SEO, content: '' }),
    },
    ...pages.map((page) => ({
      path: `${page.path.slice(1)}/index.html`.replace(/^\//, ''),
      content: renderPage(template, page),
    })),
    { path: 'sitemap.xml', content: sitemap(indexed) },
    { path: 'robots.txt', content: robots() },
    { path: 'llms.txt', content: llms(indexed) },
    { path: 'llms-full.txt', content: llmsFull() },
  ];
  return ADSENSE_PUBLISHER_ID
    ? [
        ...files,
        {
          path: 'ads.txt',
          content: `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0\n`,
        },
      ]
    : files;
}
