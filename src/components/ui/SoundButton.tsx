// Large round button that plays the word pronunciation when tapped
// Animated pulse to invite the child to press it
// TODO: implement in build phase

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, TOUCH } from '../../constants/theme';

type Props = {
  onPress: () => void;
  disabled?: boolean;
};

export function SoundButton({ onPress, disabled }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} disabled={disabled}>
      <Text style={styles.icon}>🔊</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width:           TOUCH.minTargetSize * 1.5,
    height:          TOUCH.minTargetSize * 1.5,
    borderRadius:    TOUCH.minTargetSize,
    backgroundColor: COLORS.primary,
    alignItems:      'center',
    justifyContent:  'center',
  },
  icon: { fontSize: 48 },
});
