import React from 'react';
import FormTextField from './FormTextField';

interface Props {
  name: string;
  label: string;
  placeholder?: string;
}

/** Champ numérique qui ignore les caractères autres que les chiffres pendant la saisie. */
export default function FormNumberField(props: Props) {
  // Limite la saisie à cinq chiffres, conformément à la limite supérieure du schéma.
  return (
    <FormTextField
      {...props}
      keyboardType="number-pad"
      maxLength={5}
      numbersOnly
    />
  );
}
