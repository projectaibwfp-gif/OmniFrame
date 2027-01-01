import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import type { TibiaKillStatisticsEntryDto } from '@shared/api-contract';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { AppDateTimePipe } from '../core/date-time.pipe';
import { AppNumberPipe } from '../core/number-format.pipe';
import { createPagedList } from '../core/paged-list';
import { resourceValueOr } from '../core/resource-value';
import { readSelectValue } from '../core/select-value';
import { createSort } from '../core/sort';
import { LocalizationService } from '../services/localization.service';
import { MainCharacterService } from '../services/main-character.service';
import { WorldOptionsService } from '../tibia-worlds/world-options.service';
import {
  buildKillStatisticsLabels,
  type KillStatisticsLabels,
} from './tibia-killstatistics.labels';
import { TibiaKillStatisticsService } from './tibia-killstatistics.service';

type BossFilter = 'all' | 'today' | 'week' | 'old';
type EntryPredicate = (entry: TibiaKillStatisticsEntryDto) => boolean;

const BOSS_MAX_WEEKLY_KILLS = 100;
const NO_KILLS = 0;

const isBossCandidate: EntryPredicate = (entry) =>
  entry.lastWeekKilled > NO_KILLS && entry.lastWeekKilled <= BOSS_MAX_WEEKLY_KILLS;
const wasKilledToday: EntryPredicate = (entry) => entry.lastDayKilled > NO_KILLS;

const BOSS_FILTERS: Record<BossFilter, EntryPredicate> = {
  all: () => true,
  today: (entry) => isBossCandidate(entry) && wasKilledToday(entry),
  week: (entry) => isBossCandidate(entry) && entry.lastDayKilled === NO_KILLS,
  old: (entry) => entry.lastWeekKilled === NO_KILLS && entry.lastDayKilled === NO_KILLS,
};

interface StatisticsColumn {
  field: keyof TibiaKillStatisticsEntryDto;
  label: keyof KillStatisticsLabels;
}

const COLUMNS: StatisticsColumn[] = [
  { field: 'race', label: 'race' },
  { field: 'lastDayKilled', label: 'killedDay' },
  { field: 'lastWeekKilled', label: 'killedWeek' },
  { field: 'lastDayPlayersKilled', label: 'playersDay' },
  { field: 'lastWeekPlayersKilled', label: 'playersWeek' },
];

@Component({
  selector: 'app-tibia-killstatistics',
  imports: [FormsModule, AppDateTimePipe, AppNumberPipe, PaginationComponent, SortHeaderComponent],
  templateUrl: './tibia-killstatistics.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TibiaKillStatisticsComponent {
  protected readonly bossFilters = Object.keys(BOSS_FILTERS) as BossFilter[];
  protected readonly columns = COLUMNS;
  protected readonly labels = computed(() =>
    buildKillStatisticsLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly worlds = computed(() => this.worldOptions.options());
  protected readonly worldsError = computed(() => this.worldOptions.hasError());
  protected readonly selectedWorld = linkedSignal(() => this.mainCharacterService.world());
  protected readonly statisticsResource = rxResource({
    params: () => this.selectedWorld() ?? undefined,
    stream: ({ params: world }) => this.tibiaKillStatisticsService.getKillStatistics(world),
  });
  protected readonly bossFilter = signal<BossFilter>('all');

  protected readonly statisticsData = resourceValueOr(this.statisticsResource, null);
  protected readonly statistics = computed(() => this.statisticsData()?.entries ?? []);
  protected readonly updatedAt = computed(() => this.statisticsData()?.updatedAt ?? null);
  protected readonly search = signal('');
  protected readonly sort = createSort<keyof TibiaKillStatisticsEntryDto>('lastWeekKilled', 'desc');

  protected readonly filteredStatistics = computed(() => {
    const query = this.search().trim().toLowerCase();
    return this.statistics()
      .filter(BOSS_FILTERS[this.bossFilter()])
      .filter((entry) => entry.race.toLowerCase().includes(query));
  });
  protected readonly sortedStatistics = computed(() => {
    const field = this.sort.field();
    const multiplier = this.sort.multiplier();
    return [...this.filteredStatistics()].sort((a, b) => {
      const comparison =
        field === 'race' ? a.race.localeCompare(b.race) : Number(a[field]) - Number(b[field]);
      return comparison * multiplier;
    });
  });
  protected readonly paged = createPagedList(this.sortedStatistics);

  private readonly localization = inject(LocalizationService);
  private readonly tibiaKillStatisticsService = inject(TibiaKillStatisticsService);
  private readonly worldOptions = inject(WorldOptionsService);
  private readonly mainCharacterService = inject(MainCharacterService);

  constructor() {
    this.worldOptions.retryIfFailed();
  }

  protected onWorldChange(event: Event): void {
    this.selectedWorld.set(readSelectValue(event));
    this.paged.resetPage();
  }

  protected setSearch(value: string): void {
    this.search.set(value);
    this.paged.resetPage();
  }

  protected refresh(): void {
    this.statisticsResource.reload();
  }

  protected setBossFilter(filter: BossFilter): void {
    this.bossFilter.set(filter);
    this.paged.resetPage();
  }
}
