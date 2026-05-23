// Hook to load and save player progress for a given language
// TODO: implement in build phase

import { useState, useEffect } from 'react';
import { LanguageCode } from '../models/Language';
import { PlayerProgress } from '../models/GameSession';
import { progressService } from '../services/ProgressService';

export function useProgress(language: LanguageCode) {
  const [progress, setProgress] = useState<PlayerProgress | null>(null);

  useEffect(() => {
    progressService.loadProgress(language).then(setProgress);
  }, [language]);

  const saveProgress = async (updated: PlayerProgress) => {
    await progressService.saveProgress(updated);
    setProgress(updated);
  };

  return { progress, saveProgress };
}
