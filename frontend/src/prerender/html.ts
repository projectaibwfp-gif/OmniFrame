const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value: unknown): string {
  return String(value ?? '-').replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

export function link(path: string, text: string): string {
  return `<a href="${escapeHtml(encodeURI(path))}">${escapeHtml(text)}</a>`;
}

/** Komórki są gotowym HTML-em: tekst z danych musi przejść przez `escapeHtml`. */
export function table(headers: readonly string[], rows: readonly (readonly string[])[]): string {
  const head = headers.map((header) => `<th>${escapeHtml(header)}</th>`).join('');
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="app-table-wrap"><table class="app-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

export function facts(entries: readonly (readonly [string, string | undefined])[]): string {
  const rows = entries
    .filter((entry): entry is readonly [string, string] => Boolean(entry[1]))
    .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${value}</dd></div>`)
    .join('');
  return `<dl class="app-facts">${rows}</dl>`;
}

export function section(title: string, content: string, level: 1 | 2 = 2): string {
  const heading =
    level === 1
      ? `<h1>${escapeHtml(title)}</h1>`
      : `<h2 class="app-window__title">${escapeHtml(title)}</h2>`;
  return `<section class="app-window">${heading}${content}</section>`;
}

export function paragraph(text: string): string {
  return `<p class="app-window__body">${escapeHtml(text)}</p>`;
}
