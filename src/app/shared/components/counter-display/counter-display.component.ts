import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { counterIncrease, counterReset } from '../../animations/counter.animations';

@Component({
  selector: 'app-counter-display',
  imports: [CommonModule],
  templateUrl: './counter-display.component.html',
  styleUrl: './counter-display.component.scss',
  animations: [counterIncrease, counterReset],
})
export class CounterDisplayComponent {
  value = input<number>(0);
  label = input<string>('');
  threshold = input<number>(0);
  size = input<'small' | 'medium' | 'large'>('medium');

  readonly isAboveThreshold = computed(() => this.value() >= this.threshold());
  readonly colorClass = computed(() =>
    this.isAboveThreshold() ? 'text-green-600' : 'text-orange-600'
  );
  readonly sizeClass = computed(() => {
    switch (this.size()) {
      case 'small':
        return 'text-2xl';
      case 'large':
        return 'text-6xl';
      default:
        return 'text-4xl';
    }
  });
}
