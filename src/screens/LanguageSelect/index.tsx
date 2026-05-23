// Language selection screen
// Displays flag + native name cards for EN / DE / RU / HE
// Children tap a flag to choose the language to practice
// TODO: implement in build phase

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { LANGUAGES, Language } from '../../models/Language';
import { COLORS, FONT_SIZES, BORDER_RADIUS, TOUCH } from '../../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'LanguageSelect'>;
};

export default function LanguageSelectScreen({ navigation }: Props) {
  const handleSelect = (lang: Language) => {
    navigation.navigate('Game', { language: lang.code });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleSelect(item)}>
            <Text style={styles.flag}>{item.flag}</Text>
            <Text style={styles.name}>{item.nativeName}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
  },
  card: {
    flex: 1,
    minHeight: TOUCH.cardSize,
    margin: TOUCH.cardGap / 2,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flag: {
    fontSize: 56,
  },
  name: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    marginTop: 8,
  },
});
