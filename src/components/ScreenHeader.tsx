import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/theme';

interface Props {
  title: string;
  onBack?: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

/** En-tête d'écran avec titre et boutons de retour ou d'action facultatifs. */
export default function ScreenHeader({ title, onBack, actionLabel, onAction }: Props) {
  return (
    <View style={styles.container}>
      {/* Les actions de retour et d'en-tête sont facultatives selon l'écran. */}
      {onBack && (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          style={({ pressed }) => [styles.touch, pressed && styles.pressed]}
        >
          <Text style={styles.back}>{'\u2190'}</Text>
        </Pressable>
      )}
      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>
      {actionLabel && onAction && (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  touch: { minWidth: 48, minHeight: 48, justifyContent: 'center' },
  back: { fontSize: 26, color: colors.primary },
  title: { ...typography.title, flex: 1 },
  action: {
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  actionText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  pressed: { opacity: 0.7 },
});
