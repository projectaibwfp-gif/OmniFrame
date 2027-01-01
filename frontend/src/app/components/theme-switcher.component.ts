import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LocalizationService } from '../services/localization.service';
import { ThemeService, type Theme } from '../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  templateUrl: './theme-switcher.component.html',
  styleUrl: './theme-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeSwitcherComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly currentTheme = this.themeService.currentTheme;
  protected readonly label = computed(() => {
    const isPl = this.localizationService.currentLocale() === 'pl';
    if (this.currentTheme() === 'light') {
      return isPl ? 'Włącz ciemny motyw' : 'Switch to dark theme';
    }
    return isPl ? 'Włącz jasny motyw' : 'Switch to light theme';
  });

  private readonly localizationService = inject(LocalizationService);

  protected toggleTheme(): void {
    const nextTheme: Theme = this.currentTheme() === 'light' ? 'dark' : 'light';
    this.themeService.setTheme(nextTheme);
  }
}
