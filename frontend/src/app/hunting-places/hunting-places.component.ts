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
  HUNTING_CITIES,
  HUNTING_SPOTS,
  HUNTING_SPOTS_SOURCE,
  parseAmount,
  TEAMHUNTS,
  type HuntingGroup,
  type HuntingSpot,
} from './hunting-spots.data';

type SortField = 'level' | 'name' | 'rawExp' | 'loot';

/** Miejsca poniżej tej części poziomu gracza dają mu już za mało doświadczenia. */
const LOWEST_USEFUL_LEVEL_RATIO = 0.6;

const COMPARATORS: Record<SortField, (a: HuntingSpot, b: HuntingSpot) => number> = {
  level: (a, b) => a.level - b.level,
  name: (a, b) => a.name.localeCompare(b.name),
  rawExp: (a, b) => parseAmount(a.rawExp) - parseAmount(b.rawExp),
  loot: (a, b) => parseAmount(a.loot) - parseAmount(b.loot),
};

function searchText(spot: HuntingSpot): string {
  return [spot.name, spot.setup, spot.city, ...(spot.creatures ?? [])].join(' ').toLowerCase();
}

@Component({
  selector: 'app-hunting-places',
  imports: [FormsModule, RouterLink, PaginationComponent, SortHeaderComponent],
  templateUrl: './hunting-places.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HuntingPlacesComponent {
  protected readonly source = HUNTING_SPOTS_SOURCE;
  protected readonly groups: HuntingGroup[] = [...VOCATIONS, TEAMHUNTS];
  protected readonly cities = HUNTING_CITIES;

  protected readonly labels = computed(() =>
    buildHuntingLabels(this.localizationService.currentLocale() === 'pl'),
  );

  protected readonly search = signal('');
  protected readonly activeGroup = signal<HuntingGroup>(VOCATIONS[0]);
  protected readonly level = signal<number | null>(null);
  protected readonly city = signal('');
  protected readonly setupLabel = computed(() => this.labels().setup[this.activeGroup()]);

  protected readonly sort = createSort<SortField>('level', 'asc');

  protected readonly filteredSpots = computed(() => {
    const search = this.search().trim().toLowerCase();
    const city = this.city();
    const maxLevel = this.level() ?? Infinity;
    const minLevel = (this.level() ?? 0) * LOWEST_USEFUL_LEVEL_RATIO;

    return HUNTING_SPOTS.filter(
      (spot) =>
        spot.group === this.activeGroup() &&
        spot.level >= minLevel &&
        spot.level <= maxLevel &&
        (!city || spot.city === city) &&
        searchText(spot).includes(search),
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
      this.level.set(this.mainCharacterService.level());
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

  protected setLevel(value: number | null): void {
    this.level.set(value);
    this.paged.resetPage();
  }

  protected setCity(value: string): void {
    this.city.set(value);
    this.paged.resetPage();
  }

  protected clearFilters(): void {
    this.search.set('');
    this.level.set(null);
    this.city.set('');
    this.sort.reset();
    this.paged.resetPage();
  }
}
