import React, { useEffect, useRef } from 'react';
import {
  SafeAreaView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useKeepAwake } from 'expo-keep-awake';
import { RootStackParamList } from '../../navigation/types';
import { COLORS, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { useGame, GamePhase } from '../../hooks/useGame';
import { Mascot, MascotState } from '../../components/characters/Mascot';
import { SoundButton } from '../../components/ui/SoundButton';
import { WordCard, CardStatus } from '../../components/ui/WordCard';
import { StarRating } from '../../components/ui/StarRating';
import { progressService } from '../../services/ProgressService';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Game'>;
  route: RouteProp<RootStackParamList, 'Game'>;
};

function phaseToMascot(phase: GamePhase): MascotState {
  if (phase === 'correct')     return 'celebrate';
  if (phase === 'wrong')       return 'encouraging';
  if (phase === 'playing_audio') return 'listening';
  if (phase === 'session_end') return 'happy';
  return 'idle';
}

function cardStatus(
  wordId: string,
  selectedId: string | null,
  targetId: string | null,
  phase: GamePhase,
  wrongAttempts: number,
): CardStatus {
  // After 2 wrong attempts: reveal correct card, keep wrong badge on the bad selection
  const autoReveal = phase === 'wrong' && wrongAttempts >= 2;
  if (autoReveal && wordId === targetId)  return 'revealed';
  if (autoReveal && wordId === selectedId) return 'wrong';
  if (autoReveal) return 'idle';

  if (selectedId !== wordId) return 'idle';
  if (phase === 'correct') return 'correct';
  if (phase === 'wrong')   return wordId === targetId ? 'correct' : 'wrong';
  return 'idle';
}

export default function GameScreen({ navigation, route }: Props) {
  const { language, category = 'animals' } = route.params;

  useKeepAwake();

  const game = useGame({ language, category, totalRounds: 5, numOptions: 2 });
  const progressSaved = useRef(false);

  // Auto-start session on mount
  useEffect(() => { game.startSession(); }, []);

  // Save progress when session ends (once per session)
  useEffect(() => {
    if (game.phase === 'session_end' && !progressSaved.current) {
      progressSaved.current = true;
      progressService.saveProgress({
        language,
        wordsHeard: [],
        stars: game.stars,
        lastPlayedAt: new Date(),
      }).catch(() => {});
    }
    if (game.phase === 'idle' && game.round === 1) {
      progressSaved.current = false;
    }
  }, [game.phase, game.stars, game.round, language]);

  const isAutoRevealing = game.phase === 'wrong' && game.wrongAttempts >= 2;

  if (game.phase === 'session_end') {
    return <SessionEnd score={game.score} totalRounds={game.totalRounds} stars={game.stars}
      onPlayAgain={game.startSession}
      onChangeLanguage={() => navigation.navigate('LanguageSelect')} />;
  }

  const cardsDisabled = game.phase !== 'waiting';

  return (
    <SafeAreaView style={styles.safe}>

      {/* Progress dots */}
      <View style={styles.progressRow}>
        {Array.from({ length: game.totalRounds }, (_, i) => (
          <View key={i} style={[styles.dot, i < game.round && styles.dotDone]} />
        ))}
      </View>

      {/* Mascot */}
      <View style={styles.mascotArea}>
        <Mascot state={phaseToMascot(game.phase)} />
      </View>

      {/* Sound button — tap to replay */}
      <SoundButton
        onPress={game.replayAudio}
        disabled={game.phase === 'playing_audio' || game.phase === 'correct'}
        pulsing={game.phase === 'playing_audio'}
      />

      {/* Phase label visible to parent / tester */}
      {game.phase === 'playing_audio' && (
        <Text style={styles.listeningHint}>👂 Listen…</Text>
      )}

      {/* Word cards */}
      <View style={styles.cardsRow}>
        {game.options.map(word => (
          <WordCard
            key={word.id}
            word={word}
            status={cardStatus(word.id, game.selectedId, game.targetWord?.id ?? null, game.phase, game.wrongAttempts)}
            onPress={() => game.selectWord(word.id)}
            disabled={cardsDisabled}
          />
        ))}
      </View>

      {/* Score */}
      <Text style={styles.score}>{game.score} / {game.totalRounds}</Text>

    </SafeAreaView>
  );
}

// ── Session-end overlay ───────────────────────────────────────────────────

interface SessionEndProps {
  score: number;
  totalRounds: number;
  stars: 0 | 1 | 2 | 3;
  onPlayAgain: () => void;
  onChangeLanguage: () => void;
}

function SessionEnd({ score, totalRounds, stars, onPlayAgain, onChangeLanguage }: SessionEndProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.endContainer}>
        <Text style={styles.endOwl}>🎉</Text>
        <Text style={styles.endTitle}>Well done!</Text>
        <StarRating stars={stars} />
        <Text style={styles.endScore}>{score} / {totalRounds}</Text>

        <TouchableOpacity style={styles.btnPrimary} onPress={onPlayAgain} activeOpacity={0.85}>
          <Text style={styles.btnText}>▶  Play again</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSecondary} onPress={onChangeLanguage} activeOpacity={0.85}>
          <Text style={[styles.btnText, { color: COLORS.text }]}>🌍  Change language</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingTop: 16,
    paddingBottom: 8,
  },
  dot: {
    width: 14, height: 14,
    borderRadius: 7,
    backgroundColor: '#DDD',
  },
  dotDone: { backgroundColor: COLORS.secondary },

  mascotArea: {
    alignItems: 'center',
    paddingVertical: 12,
  },

  listeningHint: {
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    opacity: 0.55,
    marginTop: 4,
  },

  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 24,
    paddingHorizontal: 16,
  },

  score: {
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    opacity: 0.5,
    marginTop: 24,
  },

  // Session-end
  endContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 32,
  },
  endOwl:    { fontSize: 96 },
  endTitle:  { fontSize: FONT_SIZES.lg, fontWeight: '800', color: COLORS.text },
  endScore:  { fontSize: FONT_SIZES.md, color: COLORS.text, opacity: 0.6 },

  btnPrimary: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: BORDER_RADIUS.button,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    marginTop: 8,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  btnSecondary: {
    width: '100%',
    paddingVertical: 18,
    borderRadius: BORDER_RADIUS.button,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  btnText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.white,
  },
});
