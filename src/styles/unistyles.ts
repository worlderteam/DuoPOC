import { StyleSheet } from 'react-native-unistyles';
import { duoBreakpoints } from '@worlder/duo';

import { darkTheme, lightTheme } from './themes';

type AppBreakpoints = typeof duoBreakpoints;
type AppThemes = { light: typeof lightTheme; dark: typeof darkTheme };

declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints extends AppBreakpoints {}
  export interface UnistylesThemes extends AppThemes {}
}

// Breakpoints change spacing only. One pane or two comes from useDuoLayout().
StyleSheet.configure({
  breakpoints: duoBreakpoints,
  themes: { light: lightTheme, dark: darkTheme },
  settings: { adaptiveThemes: true },
});
