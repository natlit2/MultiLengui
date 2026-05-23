// Animated mascot character — reacts to correct / wrong answers
// Will use Lottie animation files from assets/animations/
// TODO: implement in build phase

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type MascotState = 'idle' | 'happy' | 'encouraging' | 'celebrate';

type Props = { state: MascotState };

export function Mascot({ state }: Props) {
  // Placeholder — replace with <LottieView> in build phase
  const emoji: Record<MascotState, string> = {
    idle:        '🦉',
    happy:       '🥳',
    encouraging: '😊',
    celebrate:   '🎉',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji[state]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  emoji:     { fontSize: 96 },
});
