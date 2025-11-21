import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AudioService {
  private audioEnabledSignal = signal<boolean>(true);
  readonly isAudioEnabled = this.audioEnabledSignal.asReadonly();

  private sounds: Map<string, HTMLAudioElement> = new Map();

  constructor() {
    this.loadSounds();
  }

  private loadSounds(): void {
    // Placeholder - will use browser's notification sounds or custom sounds
    // In production, you would load actual audio files
  }

  playCardDraw(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('card-draw');
    }
  }

  playCardFlip(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('card-flip');
    }
  }

  playCardSuspense(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('suspense');
    }
  }

  playSuccess(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('success');
    }
  }

  playFailure(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('failure');
    }
  }

  playTurnPass(): void {
    if (this.audioEnabledSignal()) {
      this.playSound('turn-pass');
    }
  }

  toggleAudio(): void {
    this.audioEnabledSignal.update((enabled) => !enabled);
  }

  setAudioEnabled(enabled: boolean): void {
    this.audioEnabledSignal.set(enabled);
  }

  private playSound(soundName: string): void {
    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {
        // Ignore errors if audio playback fails
      });
    }
  }
}
