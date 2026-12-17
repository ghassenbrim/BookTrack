import React from 'react';
import { StyleSheet } from 'react-native';
import FormTextField from './FormTextField';

interface Props {
  name: string;
  label: string;
  placeholder?: string;
}

/** Champ de notes multiligne construit à partir du champ texte partagé. */
export default function FormMultilineField(props: Props) {
  // Réutilise le champ Formik standard en activant l'affichage sur plusieurs lignes.
  return (
    <FormTextField {...props} multiline numberOfLines={4} textAlignVertical="top" style={styles.multiline} />
  );
}

const styles = StyleSheet.create({
  multiline: { minHeight: 110 },
});
