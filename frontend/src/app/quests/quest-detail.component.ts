import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizationService } from '../services/localization.service';
import { QUESTS, type Quest } from './quests.data';
import type { QuestCategory } from './quest-category';
import { buildQuestDetailLabels } from './quest-detail.labels';
import { questSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';

@Component({
  selector: 'app-quest-detail',
  imports: [RouterLink],
  templateUrl: './quest-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestDetailComponent {
  readonly id = input.required<string>();

  protected readonly quest = computed<Quest | undefined>(() =>
    QUESTS.find((q) => q.id === this.id()),
  );

  protected readonly labels = computed(() =>
    buildQuestDetailLabels(this.localizationService.currentLocale() === 'pl'),
  );

  private readonly localizationService = inject(LocalizationService);

  constructor() {
    injectPageSeo(
      computed<PageSeo | null>(() => {
        const quest = this.quest();
        return quest ? questSeo(quest) : null;
      }),
    );
  }

  protected getCategoryLabel(category: QuestCategory): string {
    return this.labels()[category];
  }
}
