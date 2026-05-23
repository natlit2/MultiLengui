import { LanguageCode } from '../models/Language';
import { WordCategory } from '../models/Word';

export type RootStackParamList = {
  Home: undefined;
  LanguageSelect: undefined;
  Game: {
    language: LanguageCode;
    category?: WordCategory;
  };
};
