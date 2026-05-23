import { LanguageCode } from '../models/Language';
import { WordCategory, GameMode } from '../models/Word';

// Re-export GameMode so navigation types stay in one file
export type { GameMode } from '../models/Word';

export type RootStackParamList = {
  Home: undefined;
  LanguageSelect: undefined;
  Game: {
    language: LanguageCode;
    category?: WordCategory;
    mode?: GameMode;
  };
};
