import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const themes: Record<string, { name: string; colors: Record<string, string> }> = {
  default: { name: 'Default Light', colors: { primary: '#2E86AB', secondary: '#1B4F72', accent: '#F39C12', background: '#FFFFFF', surface: '#F8F9FA', text: '#212529' } },
  dark:    { name: 'Dark Mode',     colors: { primary: '#BB86FC', secondary: '#03DAC6', accent: '#CF6679', background: '#1E1E2E', surface: '#2D2D3F', text: '#E1E1E1' } },
  ocean:   { name: 'Ocean Blue',    colors: { primary: '#006994', secondary: '#004D6E', accent: '#00B4D8', background: '#F0F8FF', surface: '#E0F2FE', text: '#0C2340' } },
  forest:  { name: 'Forest Green',  colors: { primary: '#2D6A4F', secondary: '#1B4332', accent: '#74C69D', background: '#F0FFF4', surface: '#D8F3DC', text: '#1B4332' } },
  sunset:  { name: 'Sunset Orange', colors: { primary: '#E76F51', secondary: '#C1440E', accent: '#F4A261', background: '#FFF8F0', surface: '#FDE8D8', text: '#3D1A0A' } },
  minimal: { name: 'Minimal Gray',  colors: { primary: '#6B7280', secondary: '#374151', accent: '#9CA3AF', background: '#FFFFFF', surface: '#F9FAFB', text: '#111827' } },
};

interface ThemeContextValue {
  theme: string;
  switchTheme: (theme: string) => void;
  themes: typeof themes;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<string>(
    () => localStorage.getItem('theme') || import.meta.env.VITE_DEFAULT_THEME || 'default'
  );

  useEffect(() => {
    const t = themes[theme] || themes.default;
    Object.entries(t.colors).forEach(([k, v]) =>
      document.documentElement.style.setProperty(`--color-${k}`, v)
    );
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, switchTheme: setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
