import { Directive, ElementRef, inject, input, effect } from '@angular/core';

@Directive({
  selector: '[appCardFlip]',
  standalone: true,
})
export class CardFlipDirective {
  appCardFlip = input<boolean>(false);

  private elementRef = inject(ElementRef);

  constructor() {
    effect(() => {
      const shouldFlip = this.appCardFlip();
      const element = this.elementRef.nativeElement as HTMLElement;

      if (shouldFlip) {
        element.style.transform = 'rotateY(180deg)';
      } else {
        element.style.transform = 'rotateY(0deg)';
      }

      element.style.transition = 'transform 0.6s ease-in-out';
    });
  }
}
