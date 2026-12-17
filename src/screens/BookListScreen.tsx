import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Book } from '../models/Book';
import BookCard from '../components/BookCard';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import { colors, radius, spacing, typography } from '../theme/theme';

// Les filtres disponibles portent sur l'état de lecture du livre.
type Filter = 'all' | 'read' | 'unread';

interface Props {
  books: Book[];
  onAdd: () => void;
  onOpen: (id: string) => void;
}

/** Affiche la bibliothèque et permet de rechercher, filtrer ou ouvrir un livre. */
export default function BookListScreen({ books, onAdd, onOpen }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  // Filtre les livres d'après le texte recherché et l'état de lecture choisi.
  const q = query.trim().toLowerCase();
  const visibleBooks = books.filter((b) => {
    // La recherche ignore la casse et examine le titre ainsi que le nom de l'auteur.
    const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    // Pour les filtres « lu » et « à lire », compare l'état choisi à la valeur du livre.
    const matchesFilter = filter === 'all' || (filter === 'read') === b.isRead;
    return matchesQuery && matchesFilter;
  });

  // La liste utilise l'identifiant de chaque livre comme clé stable lors de son rendu.
  return (
    <View style={styles.screen}>
      <ScreenHeader title="BookTrack" actionLabel="+ Add" onAction={onAdd} />

      {books.length > 0 && (
        <View style={styles.controls}>
          <TextInput
            accessibilityLabel="Search books by title or author"
            placeholder="Search by title or author"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            style={styles.search}
          />
          <View style={styles.chips}>
            <Chip label="All" selected={filter === 'all'} onPress={() => setFilter('all')} />
            <Chip label="Read" selected={filter === 'read'} onPress={() => setFilter('read')} />
            <Chip label="To read" selected={filter === 'unread'} onPress={() => setFilter('unread')} />
          </View>
          <Text style={styles.count}>
            {visibleBooks.length} of {books.length} {books.length === 1 ? 'book' : 'books'}
          </Text>
        </View>
      )}

      <FlatList
        data={visibleBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookCard book={item} onPress={() => onOpen(item.id)} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          books.length === 0 ? (
            <EmptyState
              title="Your library is empty"
              message="Add your first book to start tracking your reading."
              actionLabel="Add a book"
              onAction={onAdd}
            />
          ) : (
            <EmptyState title="No matching books" message="Try another search or change the filter." />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  controls: { padding: spacing.md, paddingBottom: 0 },
  search: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.text,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm },
  count: { ...typography.caption, marginTop: spacing.sm },
  list: { flexGrow: 1, padding: spacing.md },
  separator: { height: spacing.sm },
});
