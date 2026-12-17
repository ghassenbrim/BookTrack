/** Valeurs autorisées pour le genre ; le type Genre est déduit de cette liste. */
export const GENRES = [
  'Fiction',
  'Science-Fiction',
  'Fantasy',
  'Mystery',
  'Biography',
  'History',
  'Science',
  'Self-Help',
  'Other',
] as const;

export type Genre = (typeof GENRES)[number];

/** Représentation complète d'un livre enregistré dans l'application. */
export interface Book {
  id: string;
  title: string;
  author: string;
  pages: number;
  genre: Genre;
  notes: string;
  isRead: boolean;
}

export type BookInput = Omit<Book, 'id'>;

/** Valeurs du formulaire : les nombres restent du texte jusqu'à la conversion avant validation/enregistrement. */
export interface BookFormValues {
  title: string;
  author: string;
  pages: string;
  genre: Genre | '';
  notes: string;
  isRead: boolean;
}
