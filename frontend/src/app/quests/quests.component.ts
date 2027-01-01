import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { createPagedList } from '../core/paged-list';
import { createSort } from '../core/sort';
import { LocalizationService } from '../services/localization.service';
import { QUEST_CITIES, questLevel, QUESTS, type Quest } from './quests.data';
import { buildQuestLabels, type QuestTab } from './quests.labels';

type SortField = 'name' | 'minLevel' | 'recommended';

const VISIBLE_REWARDS = 4;

const COMPARATORS: Record<SortField, (a: Quest, b: Quest) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  minLevel: (a, b) => a.minLevel - b.minLevel,
  recommended: (a, b) => questLevel(a) - questLevel(b),
};

function isInTab(quest: Quest, tab: QuestTab): boolean {
  if (tab === 'all') {
    return true;
  }
  return tab === 'guides' ? quest.guide !== undefined : quest.type === tab;
}

@Component({
  selector: 'app-quests',
  imports: [FormsModule, RouterLink, PaginationComponent, SortHeaderComponent],
  templateUrl: './quests.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestsComponent {
  protected readonly cities = QUEST_CITIES;
  protected readonly tabs: readonly QuestTab[] = ['guides', 'all', 'outfit', 'start'];

  protected readonly labels = computed(() =>
    buildQuestLabels(this.localizationService.currentLocale() === 'pl'),
  );

  protected readonly activeTab = signal<QuestTab>('guides');
  protected readonly search = signal('');
  protected readonly city = signal('');
  protected readonly level = signal<number | null>(null);

  protected readonly sort = createSort<SortField>('recommended', 'asc');

  protected readonly filteredQuests = computed(() => {
    const search = this.search().trim().toLowerCase();
    const city = this.city();
    const level = this.level() ?? Infinity;

    return QUESTS.filter(
      (quest) =>
        isInTab(quest, this.activeTab()) &&
        quest.minLevel <= level &&
        (!city || quest.cities.includes(city)) &&
        `${quest.name} ${quest.rewards.join(' ')}`.toLowerCase().includes(search),
    );
  });

  protected readonly sortedQuests = computed(() => {
    const compare = COMPARATORS[this.sort.field()];
    const multiplier = this.sort.multiplier();
    return [...this.filteredQuests()].sort((a, b) => compare(a, b) * multiplier);
  });

  protected readonly paged = createPagedList(this.sortedQuests);

  private readonly localizationService = inject(LocalizationService);

  protected setTab(tab: QuestTab): void {
    this.activeTab.set(tab);
    this.paged.resetPage();
  }

  protected setSearch(value: string): void {
    this.search.set(value);
    this.paged.resetPage();
  }

  protected setCity(value: string): void {
    this.city.set(value);
    this.paged.resetPage();
  }

  protected setLevel(value: number | null): void {
    this.level.set(value);
    this.paged.resetPage();
  }

  protected clearFilters(): void {
    this.search.set('');
    this.city.set('');
    this.level.set(null);
    this.sort.reset();
    this.paged.resetPage();
  }

  protected shortRewards(quest: Quest): string {
    const hidden = quest.rewards.length - VISIBLE_REWARDS;
    const visible = quest.rewards.slice(0, VISIBLE_REWARDS).join(', ');
    return hidden > 0 ? `${visible} +${hidden}` : visible;
  }
}
