import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cardColor',
  standalone: true,
})
export class CardColorPipe implements PipeTransform {
  transform(color: 'red' | 'black'): string {
    return color === 'red' ? 'text-red-600' : 'text-gray-900';
  }
}
