import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizationService } from '../services/localization.service';
import { buildCreatureDetailLabels } from './creature-detail.labels';
import {
  creatureResistanceEntries,
  findCreatureBySlug,
  type MergedCreature,
} from './creature-index';
import { AppNumberPipe } from '../core/number-format.pipe';
import { resistanceClass } from './resistance';
import { creatureSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';

@Component({
  selector: 'app-creature-detail',
  imports: [RouterLink, AppNumberPipe],
  templateUrl: './creature-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatureDetailComponent {
  readonly slug = input.required<string>();

  protected readonly labels = computed(() =>
    buildCreatureDetailLabels(this.localization.currentLocale() === 'pl'),
  );

  protected readonly creature = computed<MergedCreature | null>(() =>
    findCreatureBySlug(this.slug()),
  );

  protected readonly resistanceEntries = creatureResistanceEntries;
  protected readonly resistanceClass = resistanceClass;

  private readonly localization = inject(LocalizationService);

  constructor() {
    injectPageSeo(
      computed<PageSeo | null>(() => {
        const creature = this.creature();
        return creature ? creatureSeo(creature) : null;
      }),
    );
  }
}
