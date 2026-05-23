// Wraps expo-av for game audio: word pronunciation + SFX
// TODO: implement in build phase

import { LanguageCode } from '../models/Language';

export type SoundEffect = 'correct' | 'wrong' | 'star' | 'tap';

class AudioService {
  private _initialized = false;

  async init(): Promise<void> {
    // Load expo-av Audio and configure session
    // TODO: implement
    this._initialized = true;
  }

  async playWord(wordId: string, language: LanguageCode): Promise<void> {
    // Play the pronunciation audio file for a given word + language
    // TODO: implement
  }

  async playSfx(effect: SoundEffect): Promise<void> {
    // Play a short UI sound effect
    // TODO: implement
  }

  async stopAll(): Promise<void> {
    // Stop any currently playing audio
    // TODO: implement
  }

  destroy(): void {
    // Unload all sounds and release resources
    // TODO: implement
  }
}

export const audioService = new AudioService();
