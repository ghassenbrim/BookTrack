// Palette et dimensions partagées pour conserver une apparence cohérente entre les écrans.
export const colors = {
  background: '#FAF6F0',
  surface: '#FFFFFF',
  primary: '#7A3E1D',
  primaryPressed: '#5B2D14',
  text: '#2B2118',
  muted: '#6F6258',
  border: '#D9CFC4',
  error: '#B3261E',
  errorBg: '#FDECEA',
  success: '#2E6B3F',
  successBg: '#E6F2E8',
  warning: '#8A5A00',
  warningBg: '#FFF1D6',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24 };
export const radius = { sm: 8, md: 12, pill: 999 };

// Styles typographiques réutilisables ; « as const » conserve les types attendus par React Native.
export const typography = {
  title: { fontSize: 24, fontWeight: '700' as const, color: colors.text },
  heading: { fontSize: 18, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, color: colors.text },
  label: { fontSize: 15, fontWeight: '600' as const, color: colors.text },
  caption: { fontSize: 13, color: colors.muted },
};
