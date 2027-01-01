import { computed, signal, type Signal } from '@angular/core';

export const DEFAULT_PAGE_SIZE = 24;

export interface PagedList<T> {
  readonly page: Signal<number>;
  readonly total: Signal<number>;
  readonly totalPages: Signal<number>;
  readonly items: Signal<T[]>;
  readonly startIndex: Signal<number>;
  readonly endIndex: Signal<number>;
  setPage(page: number): void;
  resetPage(): void;
}

/**
 * Wraps a source signal with the current page and the derived slice. Callers keep
 * ownership of filtering and sorting, and pass the already ordered collection in.
 */
export function createPagedList<T>(
  source: Signal<readonly T[]>,
  pageSize: number = DEFAULT_PAGE_SIZE,
): PagedList<T> {
  const page = signal(1);
  const total = computed(() => source().length);

  return {
    page: page.asReadonly(),
    total,
    totalPages: computed(() => Math.max(1, Math.ceil(total() / pageSize))),
    items: computed(() => {
      const start = (page() - 1) * pageSize;
      return source().slice(start, start + pageSize);
    }),
    startIndex: computed(() => (total() === 0 ? 0 : (page() - 1) * pageSize + 1)),
    endIndex: computed(() => Math.min(page() * pageSize, total())),
    setPage: (value: number): void => page.set(value),
    resetPage: (): void => page.set(1),
  };
}
