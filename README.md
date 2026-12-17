# BookTrack — Personal Library Manager

Individual React Native project (Expo + TypeScript). **Theme: BookTrack.**
BookTrack helps a reader keep track of the books they own, want to read or have already read.

## Features
- Collection screen (`FlatList`) with search, Read / To read filters and a live counter
- Detail screen for each book
- Create, edit and delete books (delete asks for confirmation); the list updates immediately
- Empty states (empty library / no search result) and sample data on first launch
- Form built with **Formik + Yup**:
  - text fields (title, author), numeric field (pages, digits only), multiline field (notes)
  - custom genre picker built with `Modal` — the value changes only after **Confirm**; Cancel keeps the previous value
  - controlled `Switch` for the reading status
  - editing pre-populates every field
- Consistent validation: message under the field + ⚠ icon + red border + summary at the top of the form
- Accessible labels, 48 px touch targets, Flexbox layout, state-based navigation

## Installation and run
Prerequisites: Node.js 20+, and the Expo Go app on a phone or an Android/iOS emulator.

```bash
git clone <your-repo-url>
cd booktrack
npm install
npx expo install --fix   # aligns dependency versions with your Expo SDK
npx expo start
```
Scan the QR code with Expo Go, or press `a` (Android emulator) / `i` (iOS simulator).
Type check: `npm run typecheck`.

## Project structure
```
App.tsx                      state-based navigation + CRUD wiring
src/models/                  Book types, form types, mapping functions
src/data/                    sample data
src/hooks/useBooks.ts        in-memory data logic (add / update / delete)
src/validation/bookSchema.ts Yup schema
src/screens/                 List, Detail, Form screens
src/components/              reusable UI (AppButton, BookCard, Chip, EmptyState, ...)
src/components/forms/        Formik fields (text, number, multiline, picker, switch)
src/theme/theme.ts           colours, spacing, typography
```

## Screenshots
Add your screenshots in `/screenshots` and reference them here:
- Collection screen: `screenshots/list.png`
- Detail screen: `screenshots/detail.png`
- Form with validation errors: `screenshots/form-errors.png`
- Genre picker modal: `screenshots/picker.png`
