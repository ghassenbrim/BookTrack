import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import { Book, BookFormValues, BookInput, GENRES } from '../models/Book';
import { bookToFormValues, emptyFormValues, formValuesToBook } from '../models/bookMapper';
import { bookSchema } from '../validation/bookSchema';
import AppButton from '../components/AppButton';
import ErrorMessage from '../components/ErrorMessage';
import ScreenHeader from '../components/ScreenHeader';
import FormTextField from '../components/forms/FormTextField';
import FormNumberField from '../components/forms/FormNumberField';
import FormMultilineField from '../components/forms/FormMultilineField';
import FormPicker from '../components/forms/FormPicker';
import FormSwitch from '../components/forms/FormSwitch';
import { colors, spacing } from '../theme/theme';

interface Props {
  /** Si un livre est fourni, le formulaire passe en mode modification et est prérempli. */
  book?: Book;
  onSubmit: (data: BookInput) => void;
  onCancel: () => void;
}

export default function BookFormScreen({ book, onSubmit, onCancel }: Props) {
  // La présence d'un livre détermine le titre et l'action de validation du formulaire.
  const isEditing = !!book;

  return (
    <View style={styles.screen}>
      <ScreenHeader title={isEditing ? 'Edit book' : 'Add a book'} onBack={onCancel} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Définit les valeurs initiales, les règles de validation et la conversion avant envoi. */}
        <Formik<BookFormValues>
          initialValues={book ? bookToFormValues(book) : emptyFormValues}
          validationSchema={bookSchema}
          onSubmit={(values) => onSubmit(formValuesToBook(values))}
        >
          {({ handleSubmit, submitCount, errors }) => {
            // Le résumé n'apparaît qu'après une tentative d'envoi qui contient des erreurs.
            const errorCount = Object.keys(errors).length;
            return (
              <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                {submitCount > 0 && errorCount > 0 && (
                  <View style={styles.summary}>
                    <ErrorMessage
                      message={`${errorCount} field${errorCount > 1 ? 's need' : ' needs'} your attention. Fix the highlighted fields, then save again.`}
                    />
                  </View>
                )}

                <FormTextField name="title" label="Title" placeholder="e.g. Dune" />
                <FormTextField name="author" label="Author" placeholder="e.g. Frank Herbert" />
                <FormNumberField name="pages" label="Number of pages" placeholder="e.g. 320" />
                <FormPicker name="genre" label="Genre" options={GENRES} placeholder="Choose a genre" />
                <FormMultilineField name="notes" label="Notes (optional)" placeholder="Your thoughts, quotes, reminders..." />
                <FormSwitch name="isRead" label="Reading status" onText="I have read this book" offText="Not read yet" />

                <AppButton title={isEditing ? 'Save changes' : 'Add book'} onPress={() => handleSubmit()} style={styles.button} />
                <AppButton title="Cancel" variant="secondary" onPress={onCancel} />
              </ScrollView>
            );
          }}
        </Formik>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: spacing.md, paddingBottom: spacing.lg * 2 },
  summary: { marginBottom: spacing.md },
  button: { marginBottom: spacing.sm },
});
