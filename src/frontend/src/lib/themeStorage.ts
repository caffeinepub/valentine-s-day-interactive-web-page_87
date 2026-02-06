import { ThemeId, DEFAULT_THEME, isValidTheme } from './themes';

const THEME_STORAGE_KEY = 'valentine-theme';

export function saveTheme(themeId: ThemeId): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
  } catch (error) {
    console.warn('Failed to save theme to localStorage:', error);
  }
}

export function loadTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && isValidTheme(stored)) {
      return stored;
    }
  } catch (error) {
    console.warn('Failed to load theme from localStorage:', error);
  }
  return DEFAULT_THEME;
}
