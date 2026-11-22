import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { colors, darkColors } from './theme';

type ThemeMode = 'light' | 'dark';
type ThemeContextValue = { theme: ThemeMode; isDark: boolean; setTheme: (theme: ThemeMode) => void; toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue>({ theme: 'light', isDark: false, setTheme: () => {}, toggleTheme: () => {} });
const STORAGE_KEY = 'meemos-color-theme';

async function readTheme(): Promise<ThemeMode> {
  try {
    const value = Platform.OS === 'web' ? (typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null) : await SecureStore.getItemAsync(STORAGE_KEY);
    return value === 'dark' ? 'dark' : 'light';
  } catch { return 'light'; }
}
async function persistTheme(value: ThemeMode) {
  try {
    if (Platform.OS === 'web') { if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, value); }
    else await SecureStore.setItemAsync(STORAGE_KEY, value);
  } catch { /* Theme still works for the current session if storage is unavailable. */ }
}
function applyTheme(value: ThemeMode) {
  Object.assign(colors, value === 'dark' ? darkColors : {
    ink: '#211C20', inkSoft: '#30272C', text: '#211C20', paper: '#F5F0E8', card: '#FFFFFF', velvet: '#762B3A', velvetSoft: '#EADDD9',
    brass: '#C18A4A', brassText: '#8A5A00', brassSoft: '#F0E4D2', slate: '#34495E', rose: '#B98A8F', sand: '#E7DED2',
    muted: '#625B57', line: '#DCD3C8', ok: '#216E52', okSoft: '#DFEBE3', warn: '#8A5A00', warnSoft: '#F3E6CC',
    error: '#B42318', errorSoft: '#F6E1DE', info: '#285D83', infoSoft: '#DEE9F0',
  });
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('light');
  useEffect(() => { let alive = true; readTheme().then(value => { if (alive) { applyTheme(value); setThemeState(value); } }); return () => { alive = false; }; }, []);
  const setTheme = (value: ThemeMode) => { applyTheme(value); setThemeState(value); void persistTheme(value); };
  const value = useMemo(() => ({ theme, isDark: theme === 'dark', setTheme, toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark') }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() { return useContext(ThemeContext); }
