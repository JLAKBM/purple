import {
  trigger,
  state,
  style,
  transition,
  animate,
  keyframes,
} from '@angular/animations';

export const cardFlipAnimation = trigger('cardFlip', [
  state(
    'faceDown',
    style({
      transform: 'rotateY(0deg)',
    })
  ),
  state(
    'faceUp',
    style({
      transform: 'rotateY(180deg)',
    })
  ),
  transition('faceDown => faceUp', [animate('600ms ease-in')]),
  transition('faceUp => faceDown', [animate('600ms ease-out')]),
]);

export const cardPulse = trigger('pulse', [
  transition('* => pulse', [
    animate(
      '1s',
      keyframes([
        style({ transform: 'scale(1)', offset: 0 }),
        style({ transform: 'scale(1.05)', offset: 0.5 }),
        style({ transform: 'scale(1)', offset: 1 }),
      ])
    ),
  ]),
]);

export const cardSlideIn = trigger('cardSlideIn', [
  transition(':enter', [
    style({
      opacity: 0,
      transform: 'translateX(-100px)',
    }),
    animate(
      '400ms ease-out',
      style({
        opacity: 1,
        transform: 'translateX(0)',
      })
    ),
  ]),
]);
