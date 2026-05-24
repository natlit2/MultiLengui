import { Audio } from 'expo-av';
import { LanguageCode } from '../models/Language';
import { AUDIO_MAP, SFX_MAP } from '../data/audioMap';

export type SoundEffect = 'correct' | 'wrong' | 'star' | 'tap';

class AudioService {
  private currentSound: Audio.Sound | null = null;

  async init(): Promise<void> {
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
    });
  }

  async playWord(wordId: string, language: LanguageCode): Promise<void> {
    const source = AUDIO_MAP[language]?.[wordId];
    if (!source) {
      console.warn(`[Audio] no file for ${language}/${wordId}`);
      return;
    }
    await this._play(source);
  }

  async playSfx(effect: SoundEffect): Promise<void> {
    const source = SFX_MAP[effect];
    if (!source) return;
    await this._play(source);
  }

  private async _play(source: ReturnType<typeof require>): Promise<void> {
    await this._unloadCurrent();
    const { sound } = await Audio.Sound.createAsync(source, { shouldPlay: true });
    this.currentSound = sound;
    await new Promise<void>(resolve => {
      sound.setOnPlaybackStatusUpdate(status => {
        if (status.isLoaded && status.didJustFinish) {
          resolve();
        }
      });
    });
    await this._unloadCurrent();
  }

  async stopAll(): Promise<void> {
    await this._unloadCurrent();
  }

  async destroy(): Promise<void> {
    await this._unloadCurrent();
  }

  private async _unloadCurrent(): Promise<void> {
    if (this.currentSound) {
      const s = this.currentSound;
      this.currentSound = null;
      try { await s.stopAsync(); } catch {}
      try { await s.unloadAsync(); } catch {}
    }
  }
}

export const audioService = new AudioService();
