import { useState } from 'react';
import { Book, BookInput } from '../models/Book';

/** Gère les livres en mémoire et expose les actions de création, modification et suppression. */
export default function useBooks(initialBooks: Book[]) {
  const [books, setBooks] = useState<Book[]>(initialBooks);

  // Crée un identifiant, ajoute le nouveau livre en tête de liste et le renvoie à l'appelant.
  const addBook = (data: BookInput): Book => {
    const book: Book = {
      ...data,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    setBooks((prev) => [book, ...prev]);
    return book;
  };

  // Remplace les données du livre ciblé tout en conservant son identifiant.
  const updateBook = (id: string, data: BookInput) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...data } : b)));
  };

  // Retire de la liste le livre correspondant à l'identifiant fourni.
  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  return { books, addBook, updateBook, deleteBook };
}
