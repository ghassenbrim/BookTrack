import React, { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useField } from 'formik';
import AppButton from '../AppButton';
import ErrorMessage from '../ErrorMessage';
import { colors, radius, spacing, typography } from '../../theme/theme';

interface Props {
  name: string;
  label: string;
  options: readonly string[];
  placeholder?: string;
}

/**
 * Sélecteur personnalisé affiché dans une fenêtre modale.
 * La valeur du formulaire ne change qu'à la confirmation ; annuler conserve la valeur précédente.
 */
export default function FormPicker({ name, label, options, placeholder = 'Select an option' }: Props) {
  const [field, meta, helpers] = useField<string>(name);
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState<string>('');
  const showError = meta.touched && !!meta.error;

  const open = () => {
    // La sélection temporaire commence avec la valeur déjà enregistrée.
    setDraft(field.value);
    setVisible(true);
  };

  const cancel = () => {
    // Fermer sans confirmer abandonne le brouillon et conserve la valeur du formulaire.
    setVisible(false);
    helpers.setTouched(true);
  };

  const confirm = () => {
    // Transfère le choix temporaire dans Formik uniquement lors de la confirmation.
    helpers.setValue(draft);
    helpers.setTouched(true);
    setVisible(false);
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${field.value || 'none selected'}. Tap to change`}
        style={({ pressed }) => [styles.trigger, showError && styles.triggerError, pressed && styles.pressed]}
      >
        <Text style={[styles.triggerText, !field.value && styles.placeholder]}>
          {field.value || placeholder}
        </Text>
        <Text style={styles.arrow}>{'\u25BE'}</Text>
      </Pressable>
      <ErrorMessage message={showError ? meta.error : undefined} />

      <Modal visible={visible} transparent animationType="fade" onRequestClose={cancel}>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{label}</Text>
            <FlatList
              data={[...options]}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                // Compare chaque option au brouillon pour marquer le choix temporaire.
                const selected = item === draft;
                return (
                  <Pressable
                    onPress={() => setDraft(item)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    style={({ pressed }) => [styles.option, selected && styles.optionSelected, pressed && styles.pressed]}
                  >
                    <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{item}</Text>
                    {selected && <Text style={styles.check}>{'\u2713'}</Text>}
                  </Pressable>
                );
              }}
            />
            <View style={styles.actions}>
              <AppButton title="Cancel" variant="secondary" onPress={cancel} style={styles.actionButton} />
              <AppButton title="Confirm" onPress={confirm} disabled={!draft} style={styles.actionButton} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { ...typography.label, marginBottom: spacing.xs },
  trigger: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  triggerError: { borderColor: colors.error, backgroundColor: colors.errorBg, borderWidth: 2 },
  triggerText: { ...typography.body, flex: 1 },
  placeholder: { color: colors.muted },
  arrow: { fontSize: 18, color: colors.primary, marginLeft: spacing.sm },
  pressed: { opacity: 0.75 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: spacing.lg },
  sheet: {
    maxHeight: '75%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  sheetTitle: { ...typography.heading, marginBottom: spacing.sm },
  option: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  optionSelected: { backgroundColor: '#F1E8DD' },
  optionText: typography.body,
  optionTextSelected: { fontWeight: '700', color: colors.primary },
  check: { color: colors.primary, fontSize: 18, fontWeight: '700' },
  actions: { flexDirection: 'row', marginTop: spacing.md },
  actionButton: { flex: 1, marginHorizontal: spacing.xs },
});
