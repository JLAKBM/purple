import {
  Directive,
  ElementRef,
  inject,
  input,
  effect,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appPulse]',
  standalone: true,
})
export class PulseDirective implements OnDestroy {
  appPulse = input<boolean>(false);

  private elementRef = inject(ElementRef);
  private animationId?: number;

  constructor() {
    effect(() => {
      const shouldPulse = this.appPulse();

      if (shouldPulse) {
        this.startPulse();
      } else {
        this.stopPulse();
      }
    });
  }

  ngOnDestroy(): void {
    this.stopPulse();
  }

  private startPulse(): void {
    const element = this.elementRef.nativeElement as HTMLElement;
    let scale = 1;
    let increasing = true;

    const animate = () => {
      if (increasing) {
        scale += 0.01;
        if (scale >= 1.1) increasing = false;
      } else {
        scale -= 0.01;
        if (scale <= 1) increasing = true;
      }

      element.style.transform = `scale(${scale})`;
      this.animationId = requestAnimationFrame(animate);
    };

    this.animationId = requestAnimationFrame(animate);
  }

  private stopPulse(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = undefined;
    }

    const element = this.elementRef.nativeElement as HTMLElement;
    element.style.transform = 'scale(1)';
  }
}
