import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { createPagedList } from '../core/paged-list';
import { resourceValueOr } from '../core/resource-value';
import { LocalizationService } from '../services/localization.service';
import { buildBoostedLabels } from './boostable-bosses.labels';
import { BoostableBossesService } from './boostable-bosses.service';
import { withResolvedBossImage } from './boosted-bosses.data';
import { withResolvedCreatureImage } from './boosted-creatures.data';

type BoostedKind = 'boss' | 'creature';

const LIST_PAGE_SIZE = 48;

@Component({
  selector: 'app-boostable-bosses',
  imports: [FormsModule, RouterLink, PaginationComponent],
  templateUrl: './boostable-bosses.component.html',
  styleUrl: './boostable-bosses.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoostableBossesComponent {
  protected readonly kinds: BoostedKind[] = ['boss', 'creature'];
  protected readonly bossesResource = rxResource({
    stream: () => this.boostableBossesService.getBoostableBosses(),
  });
  protected readonly creaturesResource = rxResource({
    stream: () => this.boostableBossesService.getCreatures(),
  });

  protected readonly labels = computed(() =>
    buildBoostedLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly kind = signal<BoostedKind>('boss');
  protected readonly search = signal('');

  protected readonly boostedToday = computed(() => {
    const boss = this.bossesData()?.boosted;
    const creature = this.creaturesData()?.boosted;
    return [
      {
        kind: 'boss',
        label: this.labels().boss,
        target: boss ? withResolvedBossImage(boss) : null,
      },
      {
        kind: 'creature',
        label: this.labels().creature,
        target: creature ? withResolvedCreatureImage(creature) : null,
      },
    ];
  });
  protected readonly activeResource = computed(() =>
    this.kind() === 'boss' ? this.bossesResource : this.creaturesResource,
  );
  protected readonly filteredList = computed(() => {
    const query = this.search().trim().toLowerCase();
    const list =
      this.kind() === 'boss'
        ? (this.bossesData()?.boostableBossList ?? []).map(withResolvedBossImage)
        : (this.creaturesData()?.creatureList ?? []).map(withResolvedCreatureImage);
    return list.filter(({ name }) => name.toLowerCase().includes(query));
  });
  protected readonly paged = createPagedList(this.filteredList, LIST_PAGE_SIZE);

  private readonly boostableBossesService = inject(BoostableBossesService);
  private readonly localization = inject(LocalizationService);
  private readonly bossesData = resourceValueOr(this.bossesResource, null);
  private readonly creaturesData = resourceValueOr(this.creaturesResource, null);

  protected setKind(kind: BoostedKind): void {
    this.kind.set(kind);
    this.paged.resetPage();
  }

  protected setSearch(value: string): void {
    this.search.set(value);
    this.paged.resetPage();
  }
}
