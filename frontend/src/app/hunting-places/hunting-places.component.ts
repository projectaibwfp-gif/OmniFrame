import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { createPagedList } from '../core/paged-list';
import { createSort } from '../core/sort';
import { vocationFromName } from '../core/vocation';
import { LocalizationService } from '../services/localization.service';
import { MainCharacterService } from '../services/main-character.service';
import { VOCATIONS } from '../tibia/vocation';
import { buildHuntingLabels } from './hunting-places.labels';
import {
  HUNTING_SPOTS,
  HUNTING_SPOTS_SOURCE,
  parseAmount,
  TEAMHUNTS,
  type HuntingGroup,
  type HuntingSpot,
} from './hunting-spots.data';

type SortField = 'level' | 'name' | 'rawExp' | 'loot';

const COMPARATORS: Record<SortField, (a: HuntingSpot, b: HuntingSpot) => number> = {
  level: (a, b) => a.level - b.level,
  name: (a, b) => a.name.localeCompare(b.name),
  rawExp: (a, b) => parseAmount(a.rawExp) - parseAmount(b.rawExp),
  loot: (a, b) => parseAmount(a.loot) - parseAmount(b.loot),
};

@Component({
  selector: 'app-hunting-places',
  imports: [FormsModule, RouterLink, PaginationComponent, SortHeaderComponent],
  templateUrl: './hunting-places.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HuntingPlacesComponent {
  protected readonly source = HUNTING_SPOTS_SOURCE;
  protected readonly groups: HuntingGroup[] = [...VOCATIONS, TEAMHUNTS];

  protected readonly labels = computed(() =>
    buildHuntingLabels(this.localizationService.currentLocale() === 'pl'),
  );

  protected readonly search = signal('');
  protected readonly activeGroup = signal<HuntingGroup>(VOCATIONS[0]);
  protected readonly minLevel = signal<number | null>(null);
  protected readonly maxLevel = signal<number | null>(null);
  protected readonly setupLabel = computed(() => this.labels().setup[this.activeGroup()]);

  protected readonly sort = createSort<SortField>('level', 'asc');

  protected readonly filteredSpots = computed(() => {
    const search = this.search().trim().toLowerCase();
    const min = this.minLevel() ?? 0;
    const max = this.maxLevel() ?? Infinity;

    return HUNTING_SPOTS.filter(
      (spot) =>
        spot.group === this.activeGroup() &&
        spot.level >= min &&
        spot.level <= max &&
        `${spot.name} ${spot.setup ?? ''}`.toLowerCase().includes(search),
    );
  });

  protected readonly sortedSpots = computed(() => {
    const compare = COMPARATORS[this.sort.field()];
    const multiplier = this.sort.multiplier();
    return [...this.filteredSpots()].sort((a, b) => compare(a, b) * multiplier);
  });

  protected readonly paged = createPagedList(this.sortedSpots);

  private readonly localizationService = inject(LocalizationService);
  private readonly mainCharacterService = inject(MainCharacterService);

  constructor() {
    const mainCharacterVocation = vocationFromName(this.mainCharacterService.vocation());
    if (mainCharacterVocation) {
      this.activeGroup.set(mainCharacterVocation);
    }
  }

  protected setSearch(value: string): void {
    this.search.set(value);
    this.paged.resetPage();
  }

  protected setActiveGroup(group: HuntingGroup): void {
    this.activeGroup.set(group);
    this.paged.resetPage();
  }

  protected setMinLevel(value: number | null): void {
    this.minLevel.set(value);
    this.paged.resetPage();
  }

  protected setMaxLevel(value: number | null): void {
    this.maxLevel.set(value);
    this.paged.resetPage();
  }

  protected clearFilters(): void {
    this.search.set('');
    this.minLevel.set(null);
    this.maxLevel.set(null);
    this.sort.reset();
    this.paged.resetPage();
  }
}
