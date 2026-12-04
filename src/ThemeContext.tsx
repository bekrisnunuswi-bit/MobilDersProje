import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

type ThemeMode = 'light' | 'dark';

type ThemeContextValue = {
  mode: ThemeMode;
  toggleTheme: () => void;
  colors: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    border: string;
    danger: string;
  };
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_KEY = '@b211210567/theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemMode = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(systemMode === 'dark' ? 'dark' : 'light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY)
      .then((saved) => {
        if (saved === 'light' || saved === 'dark') setMode(saved);
      })
      .finally(() => setReady(true));
  }, []);

  const toggleTheme = () => {
    setMode((current) => {
      const next = current === 'light' ? 'dark' : 'light';
      AsyncStorage.setItem(THEME_KEY, next);
      return next;
    });
  };

  const colors = useMemo(
    () =>
      mode === 'dark'
        ? {
            background: '#111827',
            surface: '#1F2937',
            text: '#F9FAFB',
            muted: '#9CA3AF',
            primary: '#60A5FA',
            border: '#374151',
            danger: '#F87171',
          }
        : {
            background: '#F8FAFC',
            surface: '#FFFFFF',
            text: '#111827',
            muted: '#64748B',
            primary: '#2563EB',
            border: '#E2E8F0',
            danger: '#DC2626',
          },
    [mode],
  );

  // Kayıtlı tema okunmadan ekran çizilmez; yoksa açılışta bir an yanlış tema görünür.
  if (!ready) return null;

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme ThemeProvider içinde kullanılmalıdır');
  return context;
}
