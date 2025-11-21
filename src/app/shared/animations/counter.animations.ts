import { trigger, state, style, transition, animate } from '@angular/animations';

export const counterIncrease = trigger('counterIncrease', [
  transition('* => *', [
    style({
      transform: 'scale(1.2)',
      color: '#10b981',
    }),
    animate(
      '300ms ease-out',
      style({
        transform: 'scale(1)',
        color: '*',
      })
    ),
  ]),
]);

export const counterReset = trigger('counterReset', [
  transition('* => 0', [
    style({
      transform: 'scale(0.8)',
      color: '#ef4444',
    }),
    animate(
      '300ms ease-out',
      style({
        transform: 'scale(1)',
        color: '*',
      })
    ),
  ]),
]);

export const counterPulse = trigger('counterPulse', [
  state(
    'active',
    style({
      transform: 'scale(1.1)',
    })
  ),
  state(
    'inactive',
    style({
      transform: 'scale(1)',
    })
  ),
  transition('inactive <=> active', [animate('200ms ease-in-out')]),
]);
