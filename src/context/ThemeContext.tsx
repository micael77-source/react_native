import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme, Theme as NavTheme } from '@react-navigation/native';

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: (value?: boolean) => void;
  navTheme: NavTheme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = (value?: boolean) => {
    if (typeof value === 'boolean') setIsDark(value);
    else setIsDark((v) => !v);
  };

  const navTheme = isDark ? NavigationDarkTheme : NavigationDefaultTheme;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, navTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider');
  return ctx;
}

export default ThemeContext;
