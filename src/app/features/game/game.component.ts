import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../core/services/game.service';
import { DeckService } from '../../core/services/deck.service';
import { Prediction, PredictionResult } from '../../core/models/prediction.model';
import { GameHeaderComponent } from './components/game-header/game-header.component';
import { PredictionPanelComponent } from './components/prediction-panel/prediction-panel.component';
import { CardAnimationComponent } from './components/card-animation/card-animation.component';
import { CardHistoryComponent } from './components/card-history/card-history.component';
import { StatisticsPanelComponent } from './components/statistics-panel/statistics-panel.component';
import { Card } from '../../core/models/card.model';

@Component({
  selector: 'app-game',
  imports: [
    CommonModule,
    GameHeaderComponent,
    PredictionPanelComponent,
    CardAnimationComponent,
    CardHistoryComponent,
    StatisticsPanelComponent,
  ],
  templateUrl: './game.component.html',
  styleUrl: './game.component.scss',
})
export class GameComponent {
  private gameService = inject(GameService);
  private deckService = inject(DeckService);

  showCustomPredictionCreatorSignal = signal<boolean>(false);
  currentDrawCardsSignal = signal<Card[]>([]);
  isAnimatingSignal = signal<boolean>(false);
  pendingResultSignal = signal<PredictionResult | null>(null);
  displayedLastCardSignal = signal<Card | null>(null);
  displayedResultSignal = signal<PredictionResult | null>(null);

  readonly currentPlayer = this.gameService.currentPlayer;
  readonly gameState = this.gameService.gameState;
  readonly successCounter = this.gameService.gameState().successCounter;
  readonly globalCounter = this.gameService.gameState().globalCounter;
  readonly canPassTurn = this.gameService.canPassTurn;
  readonly isFirstDraw = this.gameService.isFirstDraw;
  readonly tableCards = this.deckService.tableCards;
  readonly remainingCards = this.deckService.remainingCards;
  readonly drawHistory = this.gameService.drawHistory;

  readonly lastCardToDisplay = computed(() => {
    // Si on a une carte affichée en attente, on l'affiche
    if (this.displayedLastCardSignal()) {
      return this.displayedLastCardSignal();
    }
    // Sinon, on affiche la dernière carte de la table (après animation)
    const cards = this.tableCards();
    return cards.length > 0 ? cards[cards.length - 1] : null;
  });

  onPredictionMade(prediction: Prediction): void {
    this.isAnimatingSignal.set(true);

    this.gameService.makePrediction(prediction).subscribe((result) => {
      this.currentDrawCardsSignal.set(result.drawnCards);
      this.pendingResultSignal.set(result);
      // Ne pas mettre à jour displayedLastCard ici, on attend l'animation
    });
  }

  onAnimationComplete(): void {
    // Maintenant que l'animation est terminée, on met à jour la dernière carte affichée
    const pendingResult = this.pendingResultSignal();
    if (pendingResult && pendingResult.drawnCards.length > 0) {
      this.displayedLastCardSignal.set(
        pendingResult.drawnCards[pendingResult.drawnCards.length - 1]
      );
    }

    // Afficher le résultat de la prédiction
    this.displayedResultSignal.set(pendingResult);

    this.isAnimatingSignal.set(false);
    setTimeout(() => {
      this.currentDrawCardsSignal.set([]);
      this.pendingResultSignal.set(null);
      this.displayedResultSignal.set(null);
    }, 2000);
  }

  onPassTurn(): void {
    this.gameService.passTurn();
    this.currentDrawCardsSignal.set([]);
    this.displayedLastCardSignal.set(null);
  }

  onCreateCustomPrediction(): void {
    this.showCustomPredictionCreatorSignal.set(true);
  }

  onCustomPredictionCreated(): void {
    this.showCustomPredictionCreatorSignal.set(false);
  }

  onCancelCustomPrediction(): void {
    this.showCustomPredictionCreatorSignal.set(false);
  }
}
