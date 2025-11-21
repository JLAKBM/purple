import { Routes } from '@angular/router';
import { gameSetupGuard } from './core/guards/game-setup.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'setup',
    pathMatch: 'full',
  },
  {
    path: 'setup',
    loadComponent: () =>
      import('./features/setup/setup.component').then((m) => m.SetupComponent),
  },
  {
    path: 'game',
    loadComponent: () =>
      import('./features/game/game.component').then((m) => m.GameComponent),
    canActivate: [gameSetupGuard],
  },
  {
    path: '**',
    redirectTo: 'setup',
  },
];
