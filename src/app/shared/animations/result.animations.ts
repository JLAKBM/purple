import { trigger, style, transition, animate, keyframes } from '@angular/animations';

export const resultShow = trigger('resultShow', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: 'scale(0.5)',
    }),
    animate(
      '500ms ease-out',
      style({
        opacity: 1,
        transform: 'scale(1)',
      })
    ),
  ]),
  transition(':leave', [
    animate(
      '300ms ease-in',
      style({
        opacity: 0,
        transform: 'scale(0.8)',
      })
    ),
  ]),
]);

export const successAnimation = trigger('success', [
  transition(':enter', [
    animate(
      '600ms ease-out',
      keyframes([
        style({ opacity: 0, transform: 'scale(0) rotate(0deg)', offset: 0 }),
        style({ opacity: 1, transform: 'scale(1.2) rotate(180deg)', offset: 0.5 }),
        style({ opacity: 1, transform: 'scale(1) rotate(360deg)', offset: 1 }),
      ])
    ),
  ]),
]);

export const failureAnimation = trigger('failure', [
  transition(':enter', [
    animate(
      '500ms ease-out',
      keyframes([
        style({ opacity: 0, transform: 'translateY(-50px)', offset: 0 }),
        style({ opacity: 1, transform: 'translateY(10px)', offset: 0.7 }),
        style({ opacity: 1, transform: 'translateY(0)', offset: 1 }),
      ])
    ),
  ]),
]);
