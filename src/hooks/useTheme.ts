import { useEffect, useState } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return saved ?? (prefersDark ? 'dark' : 'light');
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);

    // Dispatch event for other instances
    window.dispatchEvent(new Event('themechange'));
  }, [theme]);

  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (saved && saved !== theme) {
        setTheme(saved);
      }
    };
    window.addEventListener('themechange', handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener('themechange', handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, [theme]);

  const toggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return { theme, toggle };
}
