import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

/** Indique l'état de lecture avec une icône et un libellé, en plus de la couleur. */
export default function StatusBadge({ isRead }: { isRead: boolean }) {
  return (
    <View style={[styles.badge, isRead ? styles.read : styles.unread]}>
      <Text style={[styles.text, { color: isRead ? colors.success : colors.warning }]}>
        {isRead ? '\u2713 Read' : '\u25CB To read'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  read: { backgroundColor: colors.successBg },
  unread: { backgroundColor: colors.warningBg },
  text: { fontSize: 13, fontWeight: '700' },
});
