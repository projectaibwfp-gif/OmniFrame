import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppNumberPipe } from '../core/number-format.pipe';
import { LocalizationService } from '../services/localization.service';
import { DEFAULT_MAP_ZOOM } from '../tibia/tibia-map';
import { TibiaMinimapComponent } from '../tibia/tibia-minimap.component';
import { buildResistanceEntries, resistanceClass, type ResistanceEntry } from '../tibia/resistance';
import { HUNTING_PLACES, type HuntingMonster, type HuntingPlace } from './hunting-places.data';
import { buildHuntingDetailLabels } from './hunting-places-detail.labels';
import { infoForPlace, spotsForPlace, type HuntingInfo } from './hunting-spots.data';
import { wikiUrl } from '../core/tibia-wiki';
import { huntingPlaceSeo, type PageSeo } from '../core/seo-pages';
import { injectPageSeo } from '../core/seo.service';

@Component({
  selector: 'app-hunting-places-detail',
  imports: [RouterLink, AppNumberPipe, TibiaMinimapComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hunting-places-detail.component.html',
})
export class HuntingPlacesDetailComponent {
  readonly id = input.required<string>();

  protected readonly defaultMapZoom = DEFAULT_MAP_ZOOM;
  protected readonly resistanceClass = resistanceClass;
  protected readonly wikiUrl = wikiUrl;

  protected readonly place = computed<HuntingPlace | undefined>(() =>
    HUNTING_PLACES.find((p) => p.id === this.id()),
  );

  protected readonly spots = computed(() => spotsForPlace(this.id()));

  protected readonly info = computed<HuntingInfo>(() => {
    const place = this.place();
    return place ? infoForPlace(place) : {};
  });

  protected readonly skills = computed(() => {
    const { knight, paladin } = this.info().skills ?? {};
    return [knight && `Knight ${knight}`, paladin && `Paladin ${paladin}`]
      .filter(Boolean)
      .join(', ');
  });

  protected readonly labels = computed(() =>
    buildHuntingDetailLabels(this.localization.currentLocale() === 'pl'),
  );

  private readonly localization = inject(LocalizationService);

  constructor() {
    injectPageSeo(
      computed<PageSeo | null>(() => {
        const place = this.place();
        return place ? huntingPlaceSeo(place) : null;
      }),
    );
  }

  protected resistanceEntries(monster: HuntingMonster): ResistanceEntry[] {
    return buildResistanceEntries(monster.resistances);
  }
}
