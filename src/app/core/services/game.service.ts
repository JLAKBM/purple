import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { GameState, GameConfig, DrawHistory, FailureSeparator } from '../models/game-state.model';
import { Player } from '../models/player.model';
import { Prediction, PredictionResult } from '../models/prediction.model';
import { Card } from '../models/card.model';
import { DeckService } from './deck.service';
import { PredictionService } from './prediction.service';
import { StatisticsService } from './statistics.service';
import { StorageService } from './storage.service';
import { AudioService } from './audio.service';
import { randomIndex } from '../utils/array.utils';

@Injectable({ providedIn: 'root' })
export class GameService {
  private deckService = inject(DeckService);
  private predictionService = inject(PredictionService);
  private statisticsService = inject(StatisticsService);
  private storageService = inject(StorageService);
  private audioService = inject(AudioService);

  private gameStateSignal = signal<GameState>({
    config: { suits: [], players: [] },
    players: [],
    currentPlayerIndex: 0,
    successCounter: 0,
    globalCounter: 0,
    drawHistory: [],
    isActive: false,
  });

  private currentPlayerIndexSignal = computed(
    () => this.gameStateSignal().currentPlayerIndex
  );
  private successCounterSignal = computed(() => this.gameStateSignal().successCounter);
  private globalCounterSignal = computed(() => this.gameStateSignal().globalCounter);

  readonly gameState = this.gameStateSignal.asReadonly();
  readonly currentPlayer = computed(() => {
    const state = this.gameStateSignal();
    return state.players[state.currentPlayerIndex];
  });
  readonly canPassTurn = computed(() => this.successCounterSignal() >= 2);
  readonly isFirstDraw = computed(() => this.successCounterSignal() === 0);
  readonly drawHistory = computed(() => this.gameStateSignal().drawHistory);

  constructor() {
    effect(() => {
      const state = this.gameStateSignal();
      if (state.isActive) {
        this.storageService.saveGame(state);
      }
    });

    effect(() => {
      const stats = this.statisticsService.globalStats();
      this.storageService.saveStatistics(stats);
    });
  }

  initGame(config: GameConfig): void {
    const players: Player[] = config.players.map((name) => ({
      name,
      personalCounter: 0,
      totalCardsDrawn: 0,
      bestStreak: 0,
      successCount: 0,
      failureCount: 0,
    }));

    config.players.forEach((name) => {
      this.statisticsService.initializePlayer(name);
    });

    const startingPlayerIndex = randomIndex(players.length);

    this.gameStateSignal.set({
      config,
      players,
      currentPlayerIndex: startingPlayerIndex,
      successCounter: 0,
      globalCounter: 0,
      drawHistory: [],
      isActive: true,
    });

    this.deckService.createDeck(config.suits);
  }

  makePrediction(prediction: Prediction): Observable<PredictionResult> {
    const cardsToDrawCount = this.predictionService.getCardsToDrawCount(prediction);
    const drawnCards = this.deckService.drawCards(cardsToDrawCount);
    const lastCard = this.deckService.lastCard();
    const currentPlayer = this.currentPlayer();

    const success = this.predictionService.validatePrediction(
      prediction,
      drawnCards,
      lastCard
    );

    const result: PredictionResult = {
      success,
      drawnCards,
      predictionName: prediction.name,
      playerName: currentPlayer.name,
    };

    this.updateGameState(result, drawnCards);

    return of(result).pipe(delay(100));
  }

  private updateGameState(result: PredictionResult, drawnCards: Card[]): void {
    this.gameStateSignal.update((state) => {
      const newState = { ...state };
      const currentPlayerIndex = state.currentPlayerIndex;
      const currentPlayer = { ...state.players[currentPlayerIndex] };

      const drawHistoryEntry: DrawHistory = {
        id: `${Date.now()}-${Math.random()}`,
        playerId: currentPlayer.name,
        playerName: currentPlayer.name,
        predictionName: result.predictionName,
        cards: drawnCards,
        success: result.success,
        timestamp: Date.now(),
      };

      newState.drawHistory = [...state.drawHistory, drawHistoryEntry];

      if (result.success) {
        const cardsDrawn = drawnCards.length;
        newState.successCounter = state.successCounter + cardsDrawn;
        newState.globalCounter = state.globalCounter + cardsDrawn;

        currentPlayer.personalCounter = newState.successCounter;
        currentPlayer.totalCardsDrawn += cardsDrawn;
        currentPlayer.successCount++;
        currentPlayer.bestStreak = Math.max(
          currentPlayer.bestStreak,
          newState.successCounter
        );

        this.statisticsService.updatePlayerStats(
          currentPlayer.name,
          true,
          cardsDrawn,
          newState.successCounter
        );
        this.statisticsService.incrementGlobalCounter(
          cardsDrawn,
          newState.globalCounter
        );
        this.statisticsService.updateDeckCount(this.deckService.deckUsedCount());

        this.audioService.playSuccess();
      } else {
        // Ajouter les cartes de la prédiction échouée au compteur global avant de le réinitialiser
        const cardsDrawn = drawnCards.length;
        const finalGlobalCounter = state.globalCounter + cardsDrawn;

        const failureSeparator: FailureSeparator = {
          id: `separator-${Date.now()}`,
          playerName: currentPlayer.name,
          globalCounter: finalGlobalCounter,
          timestamp: Date.now(),
        };

        newState.drawHistory = [...newState.drawHistory, failureSeparator];
        newState.successCounter = 0;
        newState.globalCounter = 0;

        currentPlayer.personalCounter = 0;
        currentPlayer.totalCardsDrawn += cardsDrawn;
        currentPlayer.failureCount++;

        this.statisticsService.updatePlayerStats(currentPlayer.name, false, 0, 0);
        this.statisticsService.resetGlobalCounter(finalGlobalCounter);

        this.audioService.playFailure();
      }

      newState.players = [...state.players];
      newState.players[currentPlayerIndex] = currentPlayer;

      return newState;
    });
  }

  passTurn(): void {
    if (!this.canPassTurn()) {
      return;
    }

    this.gameStateSignal.update((state) => {
      const newState = { ...state };
      newState.successCounter = 0;

      const currentPlayerIndex = state.currentPlayerIndex;
      const currentPlayer = { ...state.players[currentPlayerIndex] };
      currentPlayer.personalCounter = 0;

      newState.players = [...state.players];
      newState.players[currentPlayerIndex] = currentPlayer;

      newState.currentPlayerIndex = (currentPlayerIndex + 1) % state.players.length;

      return newState;
    });

    this.audioService.playTurnPass();
  }

  resetGame(): void {
    this.gameStateSignal.update((state) => ({
      ...state,
      currentPlayerIndex: 0,
      successCounter: 0,
      globalCounter: 0,
      drawHistory: [],
      isActive: false,
      players: state.players.map((p) => ({
        ...p,
        personalCounter: 0,
        totalCardsDrawn: 0,
        bestStreak: 0,
        successCount: 0,
        failureCount: 0,
      })),
    }));

    this.deckService.resetDeck();
    this.statisticsService.reset();
    this.storageService.clearStorage();
  }
}
