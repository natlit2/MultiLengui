// Displays 1-3 animated stars after a round completes
// TODO: implement in build phase

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = { stars: 0 | 1 | 2 | 3 };

export function StarRating({ stars }: Props) {
  return (
    <View style={styles.row}>
      {[1, 2, 3].map((n) => (
        <Text key={n} style={[styles.star, n <= stars && styles.active]}>
          ★
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row:    { flexDirection: 'row' },
  star:   { fontSize: 48, color: '#CCC' },
  active: { color: '#FFE66D' },
});
