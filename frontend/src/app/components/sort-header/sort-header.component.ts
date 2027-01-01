import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { SortState } from '../../core/sort';

/** Nagłówek kolumny, który sortuje tabelę i podaje czytnikom kierunek. */
@Component({
  selector: 'th[appSortHeader]',
  templateUrl: './sort-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-sort]': 'ariaSort()' },
})
export class SortHeaderComponent<TField extends string> {
  readonly sort = input.required<SortState<TField>>();
  readonly field = input.required<TField>();
  readonly sorted = output<void>();

  protected readonly ariaSort = computed(() => {
    if (this.sort().field() !== this.field()) {
      return 'none';
    }
    return this.sort().direction() === 'asc' ? 'ascending' : 'descending';
  });

  protected toggle(): void {
    this.sort().toggle(this.field());
    this.sorted.emit();
  }
}
