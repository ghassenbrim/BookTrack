import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Book } from '../models/Book';
import AppButton from '../components/AppButton';
import ScreenHeader from '../components/ScreenHeader';
import StatusBadge from '../components/StatusBadge';
import { colors, radius, spacing, typography } from '../theme/theme';

interface Props {
  book: Book;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

/** Présente les informations d'un livre et les actions pour le modifier ou le supprimer. */
export default function BookDetailScreen({ book, onBack, onEdit, onDelete }: Props) {
  return (
    <View style={styles.screen}>
      <ScreenHeader title="Book details" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>
        {/* Le badge rend visible l'état de lecture du livre. */}
        <StatusBadge isRead={book.isRead} />

        {/* Regroupe les informations secondaires dans une carte. */}
        <View style={styles.card}>
          <InfoRow label="Genre" value={book.genre} />
          <InfoRow label="Pages" value={String(book.pages)} />
          <InfoRow label="Notes" value={book.notes || 'No notes yet.'} />
        </View>

        <AppButton title="Edit book" onPress={onEdit} style={styles.button} />
        <AppButton title="Delete book" variant="danger" onPress={onDelete} style={styles.button} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md },
  title: { ...typography.title, fontSize: 28 },
  author: { ...typography.body, color: colors.muted, marginBottom: spacing.sm },
  card: {
    marginVertical: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { marginBottom: spacing.md },
  rowLabel: { ...typography.caption, textTransform: 'uppercase', fontWeight: '700' },
  rowValue: { ...typography.body, marginTop: spacing.xs },
  button: { marginBottom: spacing.sm },
});
