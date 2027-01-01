const WIKI_BASE_URL = 'https://tibia.fandom.com/wiki/';

export function wikiUrl(title: string): string {
  return WIKI_BASE_URL + encodeURIComponent(title.replaceAll(' ', '_'));
}
