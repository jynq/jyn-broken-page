import { useSyncExternalStore } from 'react';
import { revealTheme } from './revealTheme';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'jyn-theme';
const pageColours: Record<Theme, string> = { light: '#e3efe9', dark: '#0d2f28' };
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const currentTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function toggleTheme(origin: Element) {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the choice then lasts until reload.
  }
  revealTheme(origin, () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageColours[next]);
    listeners.forEach((listener) => listener());
  });
}

export function useTheme() {
  return { theme: useSyncExternalStore(subscribe, currentTheme), toggleTheme };
}
