import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/theme';

interface Props {
  message?: string;
}

/** Affiche une erreur avec une icône et une annonce accessible, pas seulement une couleur. */
export default function ErrorMessage({ message }: Props) {
  // N'affiche rien lorsqu'aucun message d'erreur n'est transmis.
  if (!message) return null;
  return (
    <View style={styles.row} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <Text style={styles.icon}>{'\u26A0'}</Text>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', marginTop: spacing.xs },
  icon: { color: colors.error, marginRight: spacing.xs, fontSize: 14 },
  text: { ...typography.caption, color: colors.error, flex: 1, fontWeight: '600' },
});
