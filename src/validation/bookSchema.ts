import * as Yup from 'yup';
import { GENRES } from '../models/Book';

// Centralise les règles de validation utilisées par le formulaire d'ajout et de modification.
export const bookSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required('Title is required. Enter the name of the book.')
    .min(2, 'Title must contain at least 2 characters.')
    .max(100, 'Title cannot exceed 100 characters.'),
  author: Yup.string()
    .trim()
    .required('Author is required. Enter the author\u2019s name.')
    .min(2, 'Author must contain at least 2 characters.'),
  pages: Yup.number()
    .typeError('Pages must be a number, for example 320.')
    .required('Number of pages is required.')
    .integer('Pages must be a whole number.')
    .min(1, 'A book must have at least 1 page.')
    .max(5000, 'Pages cannot exceed 5000.'),
  genre: Yup.string()
    .required('Please choose a genre from the list.')
    .oneOf([...GENRES], 'Please choose a genre from the list.'),
  notes: Yup.string().max(500, 'Notes cannot exceed 500 characters.'),
  isRead: Yup.boolean().required(),
});
