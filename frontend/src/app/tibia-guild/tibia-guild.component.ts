import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { AppDatePipe, AppDateTimePipe } from '../core/date-time.pipe';
import { createPagedList } from '../core/paged-list';
import { resourceValueOr } from '../core/resource-value';
import { LocalizationService } from '../services/localization.service';
import { TibiaGuildService } from './tibia-guild.service';
import { buildGuildLabels } from './tibia-guild.labels';
import { guildSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';

@Component({
  selector: 'app-tibia-guild',
  imports: [RouterLink, AppDatePipe, AppDateTimePipe, PaginationComponent],
  templateUrl: './tibia-guild.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TibiaGuildComponent {
  readonly name = input.required<string>();
  protected readonly guildResource = rxResource({
    params: () => this.name(),
    stream: ({ params: name }) => this.tibiaGuildService.getGuild(name),
  });
  protected readonly guild = resourceValueOr(this.guildResource, null);

  protected readonly labels = computed(() =>
    buildGuildLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly members = computed(() => this.guild()?.members ?? []);
  protected readonly paged = createPagedList(this.members);
  protected readonly invites = computed(() => this.guild()?.invites ?? []);

  private readonly tibiaGuildService = inject(TibiaGuildService);
  private readonly localization = inject(LocalizationService);

  constructor() {
    injectPageSeo(
      computed<PageSeo | null>(() => {
        const guild = this.guild();
        return guild ? guildSeo(guild.name ?? '') : null;
      }),
    );
  }
}
