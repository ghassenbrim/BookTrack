import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/theme';
import AppButton from './AppButton';

interface Props {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Message réutilisable pour expliquer une liste vide, avec une action facultative. */
export default function EmptyState({ title, message, actionLabel, onAction }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{'\uD83D\uDCDA'}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {/* Le bouton n'est affiché que si son libellé et son action sont fournis. */}
      {actionLabel && onAction && (
        <AppButton title={actionLabel} onPress={onAction} style={styles.button} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  icon: { fontSize: 56, marginBottom: spacing.md },
  title: { ...typography.heading, textAlign: 'center' },
  message: { ...typography.body, color: colors.muted, textAlign: 'center', marginTop: spacing.sm },
  button: { marginTop: spacing.lg, alignSelf: 'stretch' },
});
