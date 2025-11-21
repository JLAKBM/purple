import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { GameService } from '../services/game.service';

export const gameSetupGuard: CanActivateFn = () => {
  const gameService = inject(GameService);
  const router = inject(Router);

  const gameState = gameService.gameState();

  if (!gameState.isActive || gameState.players.length === 0) {
    router.navigate(['/setup']);
    return false;
  }

  return true;
};
