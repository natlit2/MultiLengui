// Persists per-language progress to AsyncStorage
// TODO: implement in build phase

import { LanguageCode } from '../models/Language';
import { PlayerProgress } from '../models/GameSession';

class ProgressService {
  async loadProgress(language: LanguageCode): Promise<PlayerProgress> {
    // TODO: implement - load from AsyncStorage
    return {
      language,
      wordsHeard: [],
      stars: 0,
      lastPlayedAt: null,
    };
  }

  async saveProgress(progress: PlayerProgress): Promise<void> {
    // TODO: implement - persist to AsyncStorage
  }

  async resetAll(): Promise<void> {
    // TODO: implement - clear all stored progress (parental reset)
  }
}

export const progressService = new ProgressService();
