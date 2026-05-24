import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageCode } from '../models/Language';
import { PlayerProgress } from '../models/GameSession';

const key = (lang: LanguageCode) => `@multilengui/progress/${lang}`;

class ProgressService {
  async loadProgress(language: LanguageCode): Promise<PlayerProgress> {
    try {
      const json = await AsyncStorage.getItem(key(language));
      if (json) {
        const parsed = JSON.parse(json) as PlayerProgress;
        return {
          ...parsed,
          lastPlayedAt: parsed.lastPlayedAt ? new Date(parsed.lastPlayedAt) : null,
        };
      }
    } catch {}
    return { language, wordsHeard: [], stars: 0, lastPlayedAt: null };
  }

  async saveProgress(progress: PlayerProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(key(progress.language), JSON.stringify(progress));
    } catch {}
  }

  async resetAll(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const ours = keys.filter(k => k.startsWith('@multilengui/'));
      if (ours.length) await AsyncStorage.multiRemove(ours);
    } catch {}
  }
}

export const progressService = new ProgressService();
