import { useReducer, useEffect, useRef, useCallback } from 'react';
import { Word, WordCategory } from '../models/Word';
import { LanguageCode } from '../models/Language';
import { getWordsByCategory } from '../data/words';
import { shuffle } from '../utils/shuffle';
import { audioService } from '../services/AudioService';
import { GAME_CONFIG } from '../constants/gameConfig';

export type GamePhase =
  | 'idle'           // between rounds — triggers next round start
  | 'playing_audio'  // word audio playing; options hidden
  | 'waiting'        // options visible; waiting for user tap
  | 'correct'        // correct answer; showing celebration
  | 'wrong'          // wrong answer; replaying audio
  | 'session_end';   // all rounds complete

export interface GameState {
  phase: GamePhase;
  targetWord: Word | null;
  options: Word[];
  selectedId: string | null;
  score: number;
  round: number;
  wrongAttempts: number;
}

const INITIAL: GameState = {
  phase: 'idle',
  targetWord: null,
  options: [],
  selectedId: null,
  score: 0,
  round: 0,
  wrongAttempts: 0,
};

type Action =
  | { type: 'START_SESSION' }
  | { type: 'START_ROUND'; target: Word; options: Word[] }
  | { type: 'AUDIO_DONE' }
  | { type: 'SELECT'; wordId: string; isCorrect: boolean }
  | { type: 'ADVANCE_ROUND'; totalRounds: number }
  | { type: 'BACK_TO_WAITING' };

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START_SESSION':
      return { ...INITIAL, phase: 'idle', round: 1 };
    case 'START_ROUND':
      return { ...state, phase: 'playing_audio', targetWord: action.target, options: action.options, selectedId: null, wrongAttempts: 0 };
    case 'AUDIO_DONE':
      return state.phase === 'playing_audio' ? { ...state, phase: 'waiting' } : state;
    case 'SELECT':
      if (state.phase !== 'waiting') return state;
      return {
        ...state,
        phase: action.isCorrect ? 'correct' : 'wrong',
        selectedId: action.wordId,
        score: action.isCorrect ? state.score + 1 : state.score,
        wrongAttempts: action.isCorrect ? state.wrongAttempts : state.wrongAttempts + 1,
      };
    case 'ADVANCE_ROUND': {
      const next = state.round + 1;
      if (next > action.totalRounds) return { ...state, phase: 'session_end' };
      return { ...state, phase: 'idle', round: next, selectedId: null };
    }
    case 'BACK_TO_WAITING':
      return state.phase === 'wrong' ? { ...state, phase: 'waiting', selectedId: null } : state;
    default:
      return state;
  }
}

interface UseGameParams {
  language: LanguageCode;
  category: WordCategory;
  totalRounds?: number;
  numOptions?: number;
}

export function useGame({
  language,
  category,
  totalRounds = GAME_CONFIG.roundsPerSession,
  numOptions = 2,
}: UseGameParams) {
  const [state, dispatch] = useReducer(reducer, INITIAL);
  const wordsRef = useRef<Word[]>([]);
  const seenRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    wordsRef.current = getWordsByCategory(category);
    seenRef.current = new Set();
  }, [category]);

  // Drive the round-start: runs whenever phase becomes 'idle' with an active round
  useEffect(() => {
    if (state.phase !== 'idle' || state.round === 0) return;
    let cancelled = false;

    const words = wordsRef.current;
    if (words.length < numOptions) return;

    const unseen = words.filter(w => !seenRef.current.has(w.id));
    const pool = unseen.length > 0 ? unseen : words;
    const target = pool[Math.floor(Math.random() * pool.length)];
    seenRef.current.add(target.id);

    const distractors = shuffle(words.filter(w => w.id !== target.id)).slice(0, numOptions - 1);
    const options = shuffle([target, ...distractors]);

    dispatch({ type: 'START_ROUND', target, options });
    audioService.playWord(target.id, language).then(() => {
      if (!cancelled) dispatch({ type: 'AUDIO_DONE' });
    });

    return () => { cancelled = true; };
  }, [state.phase, state.round, language, numOptions]);

  // Auto-advance after correct feedback delay
  useEffect(() => {
    if (state.phase !== 'correct') return;
    const timer = setTimeout(() => {
      dispatch({ type: 'ADVANCE_ROUND', totalRounds });
    }, GAME_CONFIG.correctFeedbackMs);
    return () => clearTimeout(timer);
  }, [state.phase, totalRounds]);

  // Wrong feedback: replay audio then let user retry, or auto-reveal after 2 misses
  useEffect(() => {
    if (state.phase !== 'wrong') return;
    let cancelled = false;
    const autoReveal = state.wrongAttempts >= 2;

    const timer = setTimeout(async () => {
      if (cancelled) return;
      if (autoReveal) {
        // Show correct answer for 1.2s then advance
        setTimeout(() => {
          if (!cancelled) dispatch({ type: 'ADVANCE_ROUND', totalRounds });
        }, 1200);
      } else {
        if (state.targetWord) await audioService.playWord(state.targetWord.id, language);
        if (!cancelled) dispatch({ type: 'BACK_TO_WAITING' });
      }
    }, GAME_CONFIG.wrongFeedbackMs);

    return () => { cancelled = true; clearTimeout(timer); };
  }, [state.phase, state.wrongAttempts, state.targetWord, language, totalRounds]);

  const startSession = useCallback(() => {
    seenRef.current = new Set();
    dispatch({ type: 'START_SESSION' });
  }, []);

  const selectWord = useCallback((wordId: string) => {
    if (state.phase !== 'waiting') return;
    const isCorrect = wordId === state.targetWord?.id;
    dispatch({ type: 'SELECT', wordId, isCorrect });
    audioService.playSfx(isCorrect ? 'correct' : 'wrong');
  }, [state.phase, state.targetWord]);

  const replayAudio = useCallback(() => {
    if (state.phase === 'waiting' && state.targetWord) {
      audioService.playWord(state.targetWord.id, language);
    }
  }, [state.phase, state.targetWord, language]);

  const stars = Math.min(3, Math.round((state.score / Math.max(totalRounds, 1)) * 3)) as 0 | 1 | 2 | 3;

  return { ...state, totalRounds, stars, startSession, selectWord, replayAudio };
}
