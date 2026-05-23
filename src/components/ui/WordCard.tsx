import React, { useEffect, useRef } from 'react';
import { Animated, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Word } from '../../models/Word';
import { BORDER_RADIUS, TOUCH } from '../../constants/theme';

export type CardStatus = 'idle' | 'correct' | 'wrong' | 'revealed';

interface Props {
  word: Word;
  status: CardStatus;
  onPress: () => void;
  disabled: boolean;
}

export function WordCard({ word, status, onPress, disabled }: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (status === 'correct' || status === 'revealed') {
      Animated.spring(scaleAnim, {
        toValue: 1.08,
        friction: 4,
        tension: 120,
        useNativeDriver: true,
      }).start();
    } else if (status === 'wrong') {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 12,  duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -12, duration: 60, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 8,   duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -8,  duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0,   duration: 40, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, friction: 6 }).start();
      Animated.spring(shakeAnim, { toValue: 0, useNativeDriver: true }).start();
    }
  }, [status]);

  const borderColor =
    status === 'correct' || status === 'revealed' ? '#6BCB77' :
    status === 'wrong'                             ? '#FF6B6B' :
    'transparent';

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: word.cardColor,
          borderColor,
          transform: [{ scale: scaleAnim }, { translateX: shakeAnim }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.touch}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.82}
      >
        <Text style={styles.emoji}>{word.emoji}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const CARD_SIZE = TOUCH.cardSize;

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderRadius: BORDER_RADIUS.card,
    borderWidth: 4,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  touch: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 72,
    textAlign: 'center',
  },
});
