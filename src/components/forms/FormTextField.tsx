import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { useField } from 'formik';
import ErrorMessage from '../ErrorMessage';
import { colors, radius, spacing, typography } from '../../theme/theme';

interface Props extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  name: string;
  label: string;
  /** Garde uniquement les chiffres, si le champ contient une valeur numérique. */
  numbersOnly?: boolean;
}

/** Champ de texte lié à Formik ; il sert aussi de base au champ multiligne. */
export default function FormTextField({ name, label, numbersOnly = false, style, ...rest }: Props) {
  const [field, meta, helpers] = useField<string>(name);
  // Une erreur n'est montrée qu'après que le champ a été touché.
  const showError = meta.touched && !!meta.error;

  // Enregistre le texte saisi, ou seulement ses chiffres pour un champ numérique.
  const handleChange = (text: string) => {
    helpers.setValue(numbersOnly ? text.replace(/[^0-9]/g, '') : text);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        value={field.value}
        onChangeText={handleChange}
        onBlur={() => helpers.setTouched(true)}
        style={[styles.input, showError && styles.inputError, style]}
        {...rest}
      />
      <ErrorMessage message={showError ? meta.error : undefined} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { ...typography.label, marginBottom: spacing.xs },
  input: {
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  inputError: { borderColor: colors.error, backgroundColor: colors.errorBg, borderWidth: 2 },
});
