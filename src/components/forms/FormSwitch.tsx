import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { useField } from 'formik';
import { colors, radius, spacing, typography } from '../../theme/theme';

interface Props {
  name: string;
  label: string;
  onText: string;
  offText: string;
}

/** Champ booléen lié à Formik au moyen d'un interrupteur contrôlé. */
export default function FormSwitch({ name, label, onText, offText }: Props) {
  const [field, , helpers] = useField<boolean>(name);

  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.state}>{field.value ? onText : offText}</Text>
      </View>
      <Switch
        accessibilityLabel={label}
        value={field.value}
        onValueChange={(value) => {
          // Enregistre immédiatement le nouvel état de l'interrupteur dans Formik.
          helpers.setValue(value);
        }}        
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    padding: spacing.md,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  texts: { flex: 1, marginRight: spacing.md },
  label: typography.label,
  state: typography.caption,
});
