import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';

export type MascotState = 'idle' | 'listening' | 'happy' | 'encouraging' | 'celebrate';

const MASCOT_EMOJI: Record<MascotState, string> = {
  idle:        '🦉',
  listening:   '🦉',
  happy:       '🥳',
  encouraging: '🤗',
  celebrate:   '🎉',
};

interface Props { state: MascotState }

export function Mascot({ state }: Props) {
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim  = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (state === 'celebrate' || state === 'happy') {
      Animated.sequence([
        Animated.spring(scaleAnim, { toValue: 1.3, friction: 3, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1,   friction: 5, useNativeDriver: true }),
      ]).start();
    } else if (state === 'listening') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, { toValue: -6, duration: 400, useNativeDriver: true }),
          Animated.timing(bounceAnim, { toValue: 0,  duration: 400, useNativeDriver: true }),
        ]),
        { iterations: 3 }
      ).start();
    } else {
      Animated.spring(scaleAnim,  { toValue: 1, useNativeDriver: true }).start();
      Animated.spring(bounceAnim, { toValue: 0, useNativeDriver: true }).start();
    }
  }, [state]);

  return (
    <Animated.Text
      style={[
        styles.emoji,
        { transform: [{ scale: scaleAnim }, { translateY: bounceAnim }] },
      ]}
    >
      {MASCOT_EMOJI[state]}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  emoji: { fontSize: 80, textAlign: 'center' },
});
