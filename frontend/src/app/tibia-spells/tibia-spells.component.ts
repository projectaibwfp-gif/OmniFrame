import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import type { TibiaSpellDto } from '@shared/api-contract';
import { PaginationComponent } from '../components/pagination/pagination.component';
import { SortHeaderComponent } from '../components/sort-header/sort-header.component';
import { createPagedList } from '../core/paged-list';
import { resourceValueOr } from '../core/resource-value';
import { createSort } from '../core/sort';
import { LocalizationService } from '../services/localization.service';
import { TibiaSpellsService } from './tibia-spells.service';
import { buildSpellsLabels } from './tibia-spells.labels';

type SortField = 'name' | 'level' | 'mana';

const COMPARATORS: Record<SortField, (a: TibiaSpellDto, b: TibiaSpellDto) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  level: (a, b) => (a.level ?? 0) - (b.level ?? 0),
  mana: (a, b) => (a.mana ?? 0) - (b.mana ?? 0),
};

@Component({
  selector: 'app-tibia-spells',
  imports: [FormsModule, RouterLink, PaginationComponent, SortHeaderComponent],
  templateUrl: './tibia-spells.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TibiaSpellsComponent {
  protected readonly spellsResource = rxResource({
    stream: () => this.tibiaSpellsService.getSpells(),
  });
  protected readonly data = resourceValueOr(this.spellsResource, null);
  protected readonly search = signal('');

  protected readonly labels = computed(() =>
    buildSpellsLabels(this.localization.currentLocale() === 'pl'),
  );
  protected readonly spells = computed(() => {
    const query = this.search().trim().toLowerCase();
    if (!query) {
      return this.data()?.spellList ?? [];
    }

    return (this.data()?.spellList ?? []).filter(
      (spell) =>
        spell.name.toLowerCase().includes(query) || spell.spellId.toLowerCase().includes(query),
    );
  });
  protected readonly sort = createSort<SortField>('name');
  protected readonly sortedSpells = computed(() => {
    const compare = COMPARATORS[this.sort.field()];
    const multiplier = this.sort.multiplier();
    return [...this.spells()].sort((a, b) => compare(a, b) * multiplier);
  });
  protected readonly paged = createPagedList(this.sortedSpells);

  private readonly tibiaSpellsService = inject(TibiaSpellsService);
  private readonly localization = inject(LocalizationService);

  protected setSearch(value: string): void {
    this.search.set(value);
    this.paged.resetPage();
  }

  protected typeLabel(spell: TibiaSpellDto): string {
    return [spell.typeInstant && this.labels().instant, spell.typeRune && this.labels().rune]
      .filter(Boolean)
      .join(' / ');
  }
}
