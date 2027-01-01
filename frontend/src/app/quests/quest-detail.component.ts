import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { questSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';
import { wikiUrl } from '../core/tibia-wiki';
import { LocalizationService } from '../services/localization.service';
import { buildQuestDetailLabels } from './quest-detail.labels';
import { QUESTS, type Quest } from './quests.data';

@Component({
  selector: 'app-quest-detail',
  imports: [RouterLink],
  templateUrl: './quest-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestDetailComponent {
  readonly id = input.required<string>();

  protected readonly wikiUrl = wikiUrl;

  protected readonly quest = computed<Quest | undefined>(() =>
    QUESTS.find((quest) => quest.id === this.id()),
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
}
