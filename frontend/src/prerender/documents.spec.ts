import { describe, expect, it } from 'vitest';
import { PRIVATE_ROBOTS } from '../app/core/seo-pages';
import { buildFiles } from './documents';
import { escapeHtml } from './html';

const TEMPLATE =
  '<head><!-- seo:start --><title>x</title><!-- seo:end --></head><body><app-root></app-root></body>';

const files = new Map(buildFiles(TEMPLATE).map((file) => [file.path, file.content]));

function file(path: string): string {
  const content = files.get(path);
  if (content === undefined) {
    throw new Error(`Brak pliku ${path}`);
  }
  return content;
}

describe('prerendered files', () => {
  it('should put the hunting places table and links into the static page', () => {
    const page = file('hunting-places/index.html');

    expect(page).toContain('Miejsca polowań: Knight');
    expect(page).toContain('href="/hunting-places/Podzilla-Quara-EDMSRP"');
    expect(page).toContain('https://tibiapal.com/hunting');
  });

  it('should give every detail page its own title and canonical address', () => {
    const page = file('creature/abyssador/index.html');

    expect(page).toContain('<title>Abyssador - boss w Tibii');
    expect(page).toContain(
      'rel="canonical" href="https://omniframe.vercel.app/creature/abyssador"',
    );
  });

  it('should keep private pages out of the index, sitemap and llms.txt', () => {
    expect(file('profile/index.html')).toContain(PRIVATE_ROBOTS);
    expect(file('sitemap.xml')).not.toContain('/profile');
    expect(file('llms.txt')).not.toContain('/profile');
  });

  it('should list in the sitemap only pages that exist as files', () => {
    const paths = [...file('sitemap.xml').matchAll(/<loc>https:\/\/[^/]+\/([^<]*)<\/loc>/g)].map(
      ([, path]) => decodeURI(path).replaceAll('&#39;', "'"),
    );

    expect(paths.length).toBeGreaterThan(0);
    expect(paths.filter((path) => !files.has(path ? `${path}/index.html` : 'index.html'))).toEqual(
      [],
    );
  });

  it('should leave the fallback page without content and canonical address', () => {
    const page = file('app.html');

    expect(page).toContain('<app-root></app-root>');
    expect(page).not.toContain('rel="canonical"');
  });
});

describe('escapeHtml', () => {
  it('should escape markup coming from game data', () => {
    expect(escapeHtml('<b>"A" & \'B\'</b>')).toBe(
      '&lt;b&gt;&quot;A&quot; &amp; &#39;B&#39;&lt;/b&gt;',
    );
  });

  it('should show a dash for missing values', () => {
    expect(escapeHtml(undefined)).toBe('-');
  });
});
