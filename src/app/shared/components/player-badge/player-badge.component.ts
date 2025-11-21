import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-badge',
  imports: [CommonModule],
  templateUrl: './player-badge.component.html',
  styleUrl: './player-badge.component.scss',
})
export class PlayerBadgeComponent {
  name = input.required<string>();
  active = input<boolean>(false);
  counter = input<number>(0);
}
