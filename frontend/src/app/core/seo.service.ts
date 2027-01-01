import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, type Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import {
  INDEX_ROBOTS,
  canonicalUrl,
  resolveRouteSeo,
  structuredData,
  type PageSeo,
} from './seo-pages';

const STRUCTURED_DATA_ID = 'omniframe-structured-data';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private described: { path: string; page: PageSeo } | null = null;

  initialize(): void {
    this.applyForCurrentRoute();

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.applyForCurrentRoute());
  }

  /** Podaje opis strony, której treść zna dopiero komponent (np. nazwa potwora). */
  describe(page: PageSeo): void {
    this.described = { path: this.currentPath(), page };
    this.applyForCurrentRoute();
  }

  private currentPath(): string {
    return decodeURI(this.router.url.split(/[?#]/)[0]) || '/';
  }

  private applyForCurrentRoute(): void {
    const path = this.currentPath();
    const page = this.described?.path === path ? this.described.page : resolveRouteSeo(path);
    const url = canonicalUrl(page.canonicalPath ?? path);

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: page.robots ?? INDEX_ROBOTS });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.setCanonicalLink(url);

    const script = this.document.getElementById(STRUCTURED_DATA_ID);
    if (script) {
      script.textContent = JSON.stringify(structuredData(page, path));
    }
  }

  private setCanonicalLink(url: string): void {
    let link = this.document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.append(link);
    }
    link.setAttribute('href', url);
  }
}

/** Ustawia tytuł i opis strony szczegółów, gdy jej dane są gotowe. */
export function injectPageSeo(page: Signal<PageSeo | null>): void {
  const seo = inject(SeoService);
  effect(() => {
    const value = page();
    if (value) {
      seo.describe(value);
    }
  });
}
