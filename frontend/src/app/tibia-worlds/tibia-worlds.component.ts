import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import type { TibiaWorldOverviewDto } from '@shared/api-contract';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { AppDateTimePipe } from '../core/date-time.pipe';
import { AppNumberPipe } from '../core/number-format.pipe';
import { resourceValueOr } from '../core/resource-value';
import { createSort } from '../core/sort';
import { LocalizationService } from '../services/localization.service';
import { TibiaWorldsService } from './tibia-worlds.service';
import { buildWorldsLabels } from './tibia-worlds.labels';

type SortField = 'name' | 'playersOnline' | 'pvpType' | 'location';

interface WorldListSection {
  title: string;
  worlds: TibiaWorldOverviewDto[];
}

const COMPARATORS: Record<
  SortField,
  (a: TibiaWorldOverviewDto, b: TibiaWorldOverviewDto) => number
> = {
  name: (a, b) => a.name.localeCompare(b.name),
  playersOnline: (a, b) => (a.playersOnline ?? 0) - (b.playersOnline ?? 0),
  pvpType: (a, b) => (a.pvpType ?? '').localeCompare(b.pvpType ?? ''),
  location: (a, b) => (a.location ?? '').localeCompare(b.location ?? ''),
};

@Component({
  selector: 'app-tibia-worlds',
  imports: [FormsModule, RouterLink, AppDateTimePipe, AppNumberPipe, SortHeaderComponent],
  templateUrl: './tibia-worlds.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TibiaWorldsComponent {
  protected readonly worldsResource = rxResource({
    stream: () => this.tibiaWorldsService.getWorlds(),
  });
  protected readonly data = resourceValueOr(this.worldsResource, null);
  protected readonly search = signal('');
  protected readonly sort = createSort<SortField>('name');

  protected readonly labels = computed(() =>
    buildWorldsLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly sections = computed<WorldListSection[]>(() =>
    [
      { title: this.labels().regularTitle, worlds: this.data()?.regularWorlds ?? [] },
      { title: this.labels().tournamentTitle, worlds: this.data()?.tournamentWorlds ?? [] },
    ]
      .map(({ title, worlds }) => ({ title, worlds: this.filterAndSort(worlds) }))
      .filter(({ worlds }) => worlds.length > 0),
  );

  private readonly tibiaWorldsService = inject(TibiaWorldsService);
  private readonly localization = inject(LocalizationService);

  private filterAndSort(worlds: TibiaWorldOverviewDto[]): TibiaWorldOverviewDto[] {
    const query = this.search().trim().toLowerCase();
    const compare = COMPARATORS[this.sort.field()];
    const multiplier = this.sort.multiplier();
    return worlds
      .filter((world) => world.name.toLowerCase().includes(query))
      .sort((a, b) => compare(a, b) * multiplier);
  }
}
