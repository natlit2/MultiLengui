// Wraps expo-av (SDK 54) for game audio: word pronunciation + SFX
// expo-av uses Audio.Sound.createAsync / playAsync / unloadAsync pattern.
// Always unloadAsync after playback to free native audio resources.
// TODO: implement in build phase

import { Audio, AVPlaybackStatus } from 'expo-av';
import { LanguageCode } from '../models/Language';

export type SoundEffect = 'correct' | 'wrong' | 'star' | 'tap';

// SFX asset map — populated at init() time
const SFX_ASSETS: Record<SoundEffect, ReturnType<typeof require>> = {
  correct: require('../../assets/audio/sfx/correct.m4a'),
  wrong:   require('../../assets/audio/sfx/wrong.m4a'),
  star:    require('../../assets/audio/sfx/star.m4a'),
  tap:     require('../../assets/audio/sfx/tap.m4a'),
};

class AudioService {
  private _sfxSounds: Partial<Record<SoundEffect, Audio.Sound>> = {};
  private _activeWord: Audio.Sound | null = null;

  async init(): Promise<void> {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS:          false,
      staysActiveInBackground:     false,
      playsInSilentModeIOS:        true,   // word audio must play with silent switch on
      shouldDuckAndroid:           true,
      playThroughEarpieceAndroid:  false,
    });

    // Preload all SFX at startup for instant playback
    // TODO: implement — iterate SFX_ASSETS, call Audio.Sound.createAsync for each
  }

  async playWord(wordId: string, language: LanguageCode): Promise<void> {
    await this._activeWord?.stopAsync();
    await this._activeWord?.unloadAsync();
    this._activeWord = null;

    // TODO: implement
    // const asset = require(`../../assets/audio/${language}/${wordId}.m4a`);
    // const { sound } = await Audio.Sound.createAsync(asset, { shouldPlay: true });
    // this._activeWord = sound;
    // sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
    //   if (status.isLoaded && status.didJustFinish) {
    //     sound.unloadAsync();
    //     this._activeWord = null;
    //   }
    // });
  }

  async playSfx(effect: SoundEffect): Promise<void> {
    const sound = this._sfxSounds[effect];
    if (!sound) return;
    await sound.replayAsync();
    // TODO: implement — seekTo(0) then playAsync for preloaded SFX
  }

  async stopAll(): Promise<void> {
    await this._activeWord?.stopAsync();
    await this._activeWord?.unloadAsync();
    this._activeWord = null;
  }

  async destroy(): Promise<void> {
    await this.stopAll();
    for (const sound of Object.values(this._sfxSounds)) {
      await sound?.unloadAsync();
    }
    this._sfxSounds = {};
  }
}

export const audioService = new AudioService();
