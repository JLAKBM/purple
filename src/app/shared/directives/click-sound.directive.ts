import { Directive, HostListener, inject, input } from '@angular/core';
import { AudioService } from '../../core/services/audio.service';

@Directive({
  selector: '[appClickSound]',
  standalone: true,
})
export class ClickSoundDirective {
  soundType = input<'click' | 'flip' | 'success' | 'fail'>('click');

  private audioService = inject(AudioService);

  @HostListener('click')
  onClick(): void {
    const type = this.soundType();

    switch (type) {
      case 'flip':
        this.audioService.playCardFlip();
        break;
      case 'success':
        this.audioService.playSuccess();
        break;
      case 'fail':
        this.audioService.playFailure();
        break;
      default:
        this.audioService.playCardDraw();
        break;
    }
  }
}
