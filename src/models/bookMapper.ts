import { Book, BookFormValues, BookInput } from './Book';

/** Valeurs initiales utilisées lors de la création d'un livre. */
export const emptyFormValues: BookFormValues = {
  title: '',
  author: '',
  pages: '',
  genre: '',
  notes: '',
  isRead: false,
};

/** Préremplit les champs du formulaire avec les informations d'un livre existant. */
export const bookToFormValues = (book: Book): BookFormValues => ({
  title: book.title,
  author: book.author,
  pages: String(book.pages),
  genre: book.genre,
  notes: book.notes,
  isRead: book.isRead,
});

/** Convertit les valeurs saisies en données prêtes à enregistrer comme livre. */
export const formValuesToBook = (values: BookFormValues): BookInput => ({
  title: values.title.trim(),
  author: values.author.trim(),
  pages: Number(values.pages),
  genre: values.genre as BookInput['genre'],
  notes: values.notes.trim(),
  isRead: values.isRead,
});
