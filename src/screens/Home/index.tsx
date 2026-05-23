import React, { useEffect, useRef } from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { COLORS, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: Props) {
  const fadeAnim   = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }).start(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, { toValue: -14, duration: 650, useNativeDriver: true }),
          Animated.timing(bounceAnim, { toValue: 0,   duration: 650, useNativeDriver: true }),
        ])
      ).start();
    });
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>

        <Text style={styles.title}>MultiLengui</Text>
        <Text style={styles.tagline}>🌍  Learn languages through play</Text>

        <Animated.Text
          style={[styles.mascot, { transform: [{ translateY: bounceAnim }] }]}
        >
          🦉
        </Animated.Text>

        <TouchableOpacity
          style={styles.playBtn}
          onPress={() => navigation.navigate('LanguageSelect')}
          activeOpacity={0.85}
        >
          <Text style={styles.playIcon}>▶</Text>
        </TouchableOpacity>

        <View style={styles.flagRow}>
          {['🇬🇧', '🇩🇪', '🇷🇺', '🇮🇱'].map(f => (
            <Text key={f} style={styles.flag}>{f}</Text>
          ))}
        </View>

      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 8,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    opacity: 0.6,
    marginBottom: 20,
  },
  mascot: {
    fontSize: 130,
    marginVertical: 8,
  },
  playBtn: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
  },
  playIcon: {
    fontSize: 50,
    color: COLORS.white,
    marginLeft: 8,
  },
  flagRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  flag: { fontSize: 32 },
});
