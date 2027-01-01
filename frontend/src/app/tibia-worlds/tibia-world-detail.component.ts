import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { AppDatePipe } from '../core/date-time.pipe';
import { AppNumberPipe } from '../core/number-format.pipe';
import { createPagedList } from '../core/paged-list';
import { resourceValueOr } from '../core/resource-value';
import { LocalizationService } from '../services/localization.service';
import { TibiaWorldsService } from './tibia-worlds.service';
import { buildWorldDetailLabels } from './tibia-world-detail.labels';
import { worldSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';

@Component({
  selector: 'app-tibia-world-detail',
  imports: [RouterLink, AppDatePipe, AppNumberPipe, PaginationComponent],
  templateUrl: './tibia-world-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TibiaWorldDetailComponent {
  readonly name = input.required<string>();
  protected readonly worldResource = rxResource({
    params: () => this.name(),
    stream: ({ params: name }) => this.tibiaWorldsService.getWorld(name),
  });
  protected readonly world = resourceValueOr(this.worldResource, null);

  protected readonly labels = computed(() =>
    buildWorldDetailLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly onlinePlayers = computed(() => this.world()?.onlinePlayers ?? []);
  protected readonly paged = createPagedList(this.onlinePlayers);

  private readonly tibiaWorldsService = inject(TibiaWorldsService);
  private readonly localization = inject(LocalizationService);

  constructor() {
    injectPageSeo(
      computed<PageSeo | null>(() => {
        const world = this.world();
        return world ? worldSeo(world.name) : null;
      }),
    );
  }
}
