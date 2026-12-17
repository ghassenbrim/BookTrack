import { Book } from '../models/Book';

// Données de démonstration affichées au premier lancement de l'application.
export const sampleBooks: Book[] = [
  { id: '1', title: 'Dune', author: 'Frank Herbert', pages: 688, genre: 'Science-Fiction', notes: 'A masterpiece about politics, ecology and destiny on the desert planet Arrakis.', isRead: true },
  { id: '2', title: 'The Hobbit', author: 'J.R.R. Tolkien', pages: 310, genre: 'Fantasy', notes: 'Bilbo\u2019s unexpected journey. Perfect reread for winter evenings.', isRead: true },
  { id: '3', title: 'Sapiens', author: 'Yuval Noah Harari', pages: 498, genre: 'History', notes: 'A brief history of humankind. Chapters on the cognitive revolution are great.', isRead: false },
  { id: '4', title: 'Atomic Habits', author: 'James Clear', pages: 320, genre: 'Self-Help', notes: '', isRead: false },
  { id: '5', title: 'The Name of the Rose', author: 'Umberto Eco', pages: 536, genre: 'Mystery', notes: 'Medieval abbey, murders and a lot of philosophy. Start reading this month.', isRead: false },
];
