// Hook to manage audio playback lifecycle tied to a component
// TODO: implement in build phase

import { useEffect, useCallback } from 'react';
import { audioService } from '../services/AudioService';
import { LanguageCode } from '../models/Language';

export function useAudio(language: LanguageCode) {
  useEffect(() => {
    audioService.init();
    return () => { audioService.stopAll(); }; // void, not Promise<void>
  }, []);

  const playWord = useCallback(
    (wordId: string) => audioService.playWord(wordId, language),
    [language],
  );

  return { playWord };
}
