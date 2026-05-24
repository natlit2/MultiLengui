import React, { useState } from 'react';
import {
  SafeAreaView, StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { LANGUAGES, Language } from '../../models/Language';
import { WordCategory } from '../../models/Word';
import { COLORS, FONT_SIZES, BORDER_RADIUS, TOUCH } from '../../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'LanguageSelect'>;
};

const CATEGORIES: Array<{ id: WordCategory; emoji: string; label: string }> = [
  { id: 'animals',  emoji: '🐾', label: 'Animals'  },
  { id: 'food',     emoji: '🍎', label: 'Food'     },
  { id: 'colors',   emoji: '🌈', label: 'Colors'   },
  { id: 'numbers',  emoji: '🔢', label: 'Numbers'  },
  { id: 'body',     emoji: '👁️', label: 'Body'     },
  { id: 'objects',  emoji: '🪑', label: 'Objects'  },
  { id: 'clothing', emoji: '👗', label: 'Clothing' },
  { id: 'nature',   emoji: '🌳', label: 'Nature'   },
];

const LANG_CARD = TOUCH.cardSize + 20;
const CAT_CARD  = 90;

export default function LanguageSelectScreen({ navigation }: Props) {
  const [selectedLang, setSelectedLang] = useState<Language | null>(null);

  const handleCategory = (cat: WordCategory) => {
    if (!selectedLang) return;
    navigation.navigate('Game', { language: selectedLang.code, category: cat });
  };

  if (selectedLang) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.back} onPress={() => setSelectedLang(null)}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <Text style={styles.langFlag}>{selectedLang.flag}</Text>
          <Text style={styles.heading}>Choose a topic</Text>

          <View style={styles.catGrid}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={styles.catCard}
                onPress={() => handleCategory(cat.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.catEmoji}>{cat.emoji}</Text>
                <Text style={styles.catLabel}>{cat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Choose a language</Text>

        <View style={styles.langGrid}>
          {LANGUAGES.map(lang => (
            <TouchableOpacity
              key={lang.code}
              style={styles.langCard}
              onPress={() => setSelectedLang(lang)}
              activeOpacity={0.8}
            >
              <Text style={styles.flag}>{lang.flag}</Text>
              <Text style={styles.name}>{lang.nativeName}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  heading: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 24,
  },

  // Language step
  langGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  langCard: {
    width: LANG_CARD,
    height: LANG_CARD,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.card,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  flag: { fontSize: 60 },
  name: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 8,
    textAlign: 'center',
  },

  // Category step
  back: { position: 'absolute', top: 16, left: 16, padding: 8 },
  backText: { fontSize: FONT_SIZES.sm, color: COLORS.primary, fontWeight: '600' },
  langFlag: { fontSize: 64, marginBottom: 8 },

  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: 8,
  },
  catCard: {
    width: CAT_CARD,
    height: CAT_CARD,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.card,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  catEmoji: { fontSize: 36 },
  catLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 4,
  },
});
