import React, { useState } from 'react';
import { Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import useBooks from './src/hooks/useBooks';
import { sampleBooks } from './src/data/sampleBooks';
import { BookInput } from './src/models/Book';
import BookListScreen from './src/screens/BookListScreen';
import BookDetailScreen from './src/screens/BookDetailScreen';
import BookFormScreen from './src/screens/BookFormScreen';
import { colors } from './src/theme/theme';

/** Décrit les écrans possibles et l'identifiant nécessaire pour afficher un livre précis. */
type Route =
  | { name: 'list' }
  | { name: 'detail'; id: string }
  | { name: 'form'; id?: string };

/** Assemble l'application et coordonne les changements d'écran et les actions sur les livres. */
export default function App() {
  // Le hook centralise la liste des livres et les opérations qui la modifient.
  const { books, addBook, updateBook, deleteBook } = useBooks(sampleBooks);
  // La route sélectionnée détermine quel écran est rendu.
  const [route, setRoute] = useState<Route>({ name: 'list' });

  // Seuls les écrans détail et formulaire peuvent désigner un livre par son identifiant.
  const routeId = route.name === 'list' ? undefined : route.id;
  const selected = books.find((b) => b.id === routeId);

  // Le formulaire réutilise cette fonction pour créer un livre ou enregistrer ses changements.
  const handleSubmit = (data: BookInput) => {
    if (selected) {
      updateBook(selected.id, data);
      setRoute({ name: 'detail', id: selected.id });
    } else {
      addBook(data);
      setRoute({ name: 'list' });
    }
  };

  // Demande confirmation avant de supprimer définitivement un livre de la liste.
  const handleDelete = (id: string) => {
    Alert.alert('Delete this book?', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteBook(id);
          setRoute({ name: 'list' });
        },
      },
    ]);
  };

  // Construit l'écran correspondant à la route actuelle et lui transmet ses actions.
  let content: React.ReactNode;
  if (route.name === 'detail' && selected) {
    content = (
      <BookDetailScreen
        book={selected}
        onBack={() => setRoute({ name: 'list' })}
        onEdit={() => setRoute({ name: 'form', id: selected.id })}
        onDelete={() => handleDelete(selected.id)}
      />
    );
  } else if (route.name === 'form') {
    content = (
      <BookFormScreen
        key={selected?.id ?? 'new'}
        book={selected}
        onSubmit={handleSubmit}
        onCancel={() => setRoute(selected ? { name: 'detail', id: selected.id } : { name: 'list' })}
      />
    );
  } else {
    content = (
      <BookListScreen
        books={books}
        onAdd={() => setRoute({ name: 'form' })}
        onOpen={(id) => setRoute({ name: 'detail', id })}
      />
    );
  }

  // Le fournisseur et la vue sécurisée gèrent les zones système autour de l'application.
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
        <StatusBar style="dark" />
        {content}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
