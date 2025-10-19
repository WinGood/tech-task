import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'appPluralize' })
export class PluralizePipe implements PipeTransform {
  transform(count: number, words: string[]): string {
    const cases = [2, 0, 1, 1, 1, 2];
    return words[
      count % 100 > 4 && count % 100 < 20 ? 2 : cases[Math.min(count % 10, 5)]
    ];
  }
}
