// Main game screen
// Presents a word audio + image cards; child taps the matching picture
// TODO: implement in build phase

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { COLORS, FONT_SIZES } from '../../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Game'>;
  route: RouteProp<RootStackParamList, 'Game'>;
};

export default function GameScreen({ route }: Props) {
  const { language } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.placeholder}>Game screen – {language.toUpperCase()}</Text>
      <Text style={styles.sub}>TODO: implement game loop</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.primary,
  },
  sub: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    marginTop: 12,
  },
});
