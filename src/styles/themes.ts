const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

const maxWidth = {
  text: 640,
  form: 560,
} as const;

export const lightTheme = {
  colors: {
    background: '#ffffff',
    surface: '#f4f4f2',
    text: '#1d1d1b',
    muted: '#6b6b68',
    accent: '#2f5bd3',
    border: '#e2e2de',
    selected: '#e7eefc',
  },
  spacing,
  maxWidth,
} as const;

export const darkTheme = {
  colors: {
    background: '#121212',
    surface: '#1e1e1d',
    text: '#f2f2ef',
    muted: '#a0a09b',
    accent: '#8aa8ff',
    border: '#2e2e2c',
    selected: '#22304f',
  },
  spacing,
  maxWidth,
} as const;
