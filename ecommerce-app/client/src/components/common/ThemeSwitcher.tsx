import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeSwitcher() {
  const { theme, switchTheme, themes } = useTheme();

  return (
    <select
      value={theme}
      onChange={(e) => switchTheme(e.target.value)}
      className="bg-transparent text-white text-sm border border-white/30 rounded px-2 py-1"
      aria-label="Select theme"
    >
      {Object.entries(themes).map(([id, t]) => (
        <option key={id} value={id} className="text-text bg-background">
          {t.name}
        </option>
      ))}
    </select>
  );
}
