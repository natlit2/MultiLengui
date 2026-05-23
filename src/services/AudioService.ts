// Audio service using expo-av (SDK 54).
// MVP mode: playWord simulates audio duration so game timing works correctly
// without bundled .m4a files. Replace the stub body with real expo-av calls
// once audio assets are exported from Google Cloud TTS.
//
// Real pattern (when files are bundled):
//   await Audio.setAudioModeAsync({ playsInSilentModeIOS: true, shouldDuckAndroid: true });
//   const { sound } = await Audio.Sound.createAsync(AUDIO_MAP[language][wordId]);
//   await sound.playAsync();
//   sound.setOnPlaybackStatusUpdate(s => { if (s.isLoaded && s.didJustFinish) sound.unloadAsync(); });

import { LanguageCode } from '../models/Language';

export type SoundEffect = 'correct' | 'wrong' | 'star' | 'tap';

const WORD_AUDIO_DURATION_MS = 1200;

class AudioService {
  async init(): Promise<void> {
    // No-op until audio files are bundled.
    // Call Audio.setAudioModeAsync({ playsInSilentModeIOS: true, shouldDuckAndroid: true }) here.
  }

  async playWord(wordId: string, language: LanguageCode): Promise<void> {
    // Simulates pronunciation playback duration so the game loop timing is correct.
    // Replace with real expo-av playback when .m4a files exist in assets/audio/<lang>/.
    console.log(`[Audio] playWord: ${wordId} (${language})`);
    await new Promise<void>(resolve => setTimeout(resolve, WORD_AUDIO_DURATION_MS));
  }

  async playSfx(effect: SoundEffect): Promise<void> {
    // No-op until SFX files exist in assets/audio/sfx/.
    console.log(`[Audio] playSfx: ${effect}`);
  }

  async stopAll(): Promise<void> {
    // No-op in stub mode.
  }

  async destroy(): Promise<void> {
    // No-op in stub mode.
  }
}

export const audioService = new AudioService();
