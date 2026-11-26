import { useCallback, useEffect, useState } from 'react';

// Light / dark theme. The theme is set as <html data-theme="..."> and the colours live in
// styles/variables.css. index.html applies it before first paint (same storage key).
const STORAGE_KEY = 'tiffin-trail-theme';
const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

function readSavedTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export default function useTheme() {
  const [theme, setTheme] = useState(() => readSavedTheme() ?? (systemQuery().matches ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Until the user picks a theme, keep following the operating system setting.
  useEffect(() => {
    const query = systemQuery();
    const onChange = (event) => {
      if (!readSavedTheme()) setTheme(event.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts until the page is closed */
    }
    setTheme(next);
  }, [theme]);

  return { theme, toggleTheme };
}
