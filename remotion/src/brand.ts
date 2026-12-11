// Markenfarben, übernommen aus Content-Vault (video/render*.py = SafeSlot, templates/karussell-v3.html = Agentur)
export type BrandKey = 'safeslot' | 'agentur';

export type Brand = {
  name: string;
  dark: string; // Hook- und Problem-Szenen
  light: string; // Lösungs-Szenen
  ink: string; // Text auf hell
  onDark: string; // Text auf dunkel
  accent: string;
  accentDeep: string;
  accentSoft: string;
  muted: string;
  danger: string;
  good: string;
  head: string;
  body: string;
  handle: string;
  url: string;
};

export const BRANDS: Record<BrandKey, Brand> = {
  safeslot: {
    name: 'SafeSlot',
    dark: '#141317',
    light: '#ededed',
    ink: '#2b2b2f',
    onDark: '#ffffff',
    accent: '#6a4fc8',
    accentDeep: '#4f3a9e',
    accentSoft: '#e4dff6',
    muted: '#5e5e5e',
    danger: '#f2786b',
    good: '#1b6b3a',
    head: 'Lexend',
    body: 'Outfit',
    handle: '@safeslot.de',
    url: 'safeslot.de',
  },
  agentur: {
    name: 'Mick Ihde – Projects',
    dark: '#0b0b0c',
    light: '#f4f3ef',
    ink: '#0b0b0c',
    onDark: '#f4f3ef',
    accent: '#22c55e',
    accentDeep: '#15803d',
    accentSoft: '#e6f4ea',
    muted: '#6f6e69',
    danger: '#ef4444',
    good: '#15803d',
    head: 'Inter',
    body: 'Inter',
    handle: '@mickihde.de',
    url: 'mickihde.de',
  },
};
