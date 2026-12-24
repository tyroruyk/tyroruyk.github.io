import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';
type Choice = Theme | 'system';

const STORAGE_KEY = 'theme';
const QUERY = '(prefers-color-scheme: dark)';

const readChoice = (): Choice => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : 'system';
  } catch {
    return 'system';
  }
};

const systemTheme = (): Theme => (window.matchMedia(QUERY).matches ? 'dark' : 'light');

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'dark' ? '#0F0F11' : '#F5F5F3');
};

/**
 * Theme state with a system default. Until the visitor picks a side we follow
 * `prefers-color-scheme` live; once they toggle, that choice is remembered.
 */
export const useTheme = () => {
  const [choice, setChoice] = useState<Choice>(readChoice);
  const [system, setSystem] = useState<Theme>(systemTheme);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const onChange = () => setSystem(media.matches ? 'dark' : 'light');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const theme: Theme = choice === 'system' ? system : choice;

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setChoice((current) => {
      const resolved = current === 'system' ? systemTheme() : current;
      const next: Theme = resolved === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Private mode or blocked storage: the toggle still works for this visit.
      }
      return next;
    });
  }, []);

  return { theme, toggle };
};
