import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { AuthService } from './auth/auth.service';
import { buildAppLabels } from './app.labels';
import { buildNavGroups } from './app.navigation';
import { BoostedService } from './services/boosted.service';
import { LocalizationService } from './services/localization.service';
import { MainCharacterService } from './services/main-character.service';
import { LanguageSwitcherComponent } from './components/language-switcher.component';
import { ThemeSwitcherComponent } from './components/theme-switcher.component';
import { APP_DISPLAY_NAME } from '@shared/runtime-config';

const LOGIN_PATH = '/login';
const FALLBACK_INITIAL = 'U';

@Component({
  selector: 'app-root',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    LanguageSwitcherComponent,
    ThemeSwitcherComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeMobileNav()' },
})
export class AppComponent {
  protected readonly appDisplayName = APP_DISPLAY_NAME;
  protected readonly authService = inject(AuthService);
  protected readonly navOpen = signal(false);

  protected readonly labels = computed(() =>
    buildAppLabels(this.localizationService.currentLocale() === 'pl'),
  );
  protected readonly navGroups = computed(() =>
    buildNavGroups(this.localizationService.currentLocale(), this.authService.isAdmin()),
  );
  protected readonly isLoginPage = computed(() => this.currentUrl().startsWith(LOGIN_PATH));

  protected readonly accountLabel = computed(() => {
    const character = this.mainCharacterService.character();
    if (!character) {
      return this.authService.user()?.fullName ?? '';
    }
    const details = [
      `${this.mainCharacterService.vocationShort()} ${character.level ?? ''}`.trim(),
      character.world,
    ];
    return [character.name, ...details].filter(Boolean).join(', ');
  });
  protected readonly accountInitial = computed(
    () => this.accountLabel().charAt(0).toUpperCase() || FALLBACK_INITIAL,
  );

  protected readonly boostedTargets = computed(() => {
    const boss = this.boostedService.boostedBoss();
    const creature = this.boostedService.boostedCreature();
    return [
      { kind: 'boss', label: this.labels().boss, target: boss },
      { kind: 'creature', label: this.labels().creature, target: creature },
    ].flatMap(({ kind, label, target }) =>
      target ? [{ kind, label, name: target.name, imageUrl: target.imageUrl }] : [],
    );
  });

  private readonly boostedService = inject(BoostedService);
  private readonly localizationService = inject(LocalizationService);
  private readonly mainCharacterService = inject(MainCharacterService);
  private readonly router = inject(Router);
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected toggleMobileNav(): void {
    this.navOpen.update((value) => !value);
  }

  protected closeMobileNav(): void {
    this.navOpen.set(false);
  }

  protected async logout(): Promise<void> {
    const signedOut = await this.authService.logout();
    this.closeMobileNav();
    if (signedOut) {
      await this.router.navigateByUrl(LOGIN_PATH);
    }
  }
}
