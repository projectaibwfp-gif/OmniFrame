import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_DISPLAY_NAME } from '@shared/runtime-config';
import { LocalizationService } from '../services/localization.service';
import { buildAboutLabels } from './about.labels';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly appDisplayName = APP_DISPLAY_NAME;
  protected readonly labels = computed(() =>
    buildAboutLabels(this.localization.currentLocale() === 'pl'),
  );

  private readonly localization = inject(LocalizationService);
}
