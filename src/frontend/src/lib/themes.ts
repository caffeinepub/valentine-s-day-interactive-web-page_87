export const THEMES = {
  romantic: {
    id: 'romantic',
    name: 'Romantic Pink',
    emoji: '💖'
  },
  candy: {
    id: 'candy',
    name: 'Sweet Candy',
    emoji: '🍬'
  },
  peach: {
    id: 'peach',
    name: 'Peachy Keen',
    emoji: '🍑'
  },
  mint: {
    id: 'mint',
    name: 'Mint Fresh',
    emoji: '🍃'
  },
  lavender: {
    id: 'lavender',
    name: 'Lavender Dream',
    emoji: '💜'
  }
} as const;

export type ThemeId = keyof typeof THEMES;

export const DEFAULT_THEME: ThemeId = 'romantic';

export function getThemeList() {
  return Object.values(THEMES);
}

export function isValidTheme(themeId: string): themeId is ThemeId {
  return themeId in THEMES;
}
