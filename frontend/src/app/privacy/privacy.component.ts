import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LocalizationService } from '../services/localization.service';
import { PRIVACY_CONTACT_URL, buildPrivacyLabels } from './privacy.labels';

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyComponent {
  protected readonly contactUrl = PRIVACY_CONTACT_URL;
  protected readonly labels = computed(() =>
    buildPrivacyLabels(this.localization.currentLocale() === 'pl'),
  );

  private readonly localization = inject(LocalizationService);
}
