import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Book } from '../models/Book';
import { colors, radius, spacing, typography } from '../theme/theme';
import StatusBadge from './StatusBadge';

interface Props {
  book: Book;
  onPress: () => void;
}

export default function BookCard({ book, onPress }: Props) {
  // La carte est activable et décrit le livre aux technologies d'assistance.
  // Son apparence change brièvement pendant l'appui.
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${book.title} by ${book.author}, ${book.isRead ? 'read' : 'to read'}. Open details`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
        <Text style={styles.meta}>{book.genre} {'\u00B7'} {book.pages} pages</Text>
      </View>
      <StatusBadge isRead={book.isRead} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 72,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { backgroundColor: '#F1E8DD' },
  info: { flex: 1, marginRight: spacing.sm },
  title: typography.heading,
  author: { ...typography.body, color: colors.muted },
  meta: { ...typography.caption, marginTop: spacing.xs },
});
