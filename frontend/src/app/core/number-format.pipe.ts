import { Pipe, type PipeTransform } from '@angular/core';
import { formatNumber } from './number-format';

const NO_VALUE = '-';

/** Liczba z separatorem tysięcy, format z `NUMBER_FORMAT_LOCALE`. */
@Pipe({ name: 'appNumber' })
export class AppNumberPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return value === null || value === undefined ? NO_VALUE : formatNumber(value);
  }
}
