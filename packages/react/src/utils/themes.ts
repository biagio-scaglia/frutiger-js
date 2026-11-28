export type FrutigerThemeName = 'aero' | 'ocean' | 'meadow' | 'sunset' | 'vista' | 'windows7';

export interface FrutigerThemeMeta {
  id: FrutigerThemeName;
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  previewGradient: string;
  importPath: string;
  cdnUrl: string;
}

const CDN_BASE = 'https://cdn.jsdelivr.net/npm/@frutiger.js/core/dist/themes';

export const FRUTIGER_THEMES: readonly FrutigerThemeMeta[] = [
  {
    id: 'aero',
    name: 'Aero Sky',
    tagline: 'Daylight sky, crystalline glass & fresh green grass',
    primaryColor: '#0284c7',
    secondaryColor: '#0d9488',
    previewGradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 55%, #dcfce7 100%)',
    importPath: '@frutiger.js/core/themes/aero.css',
    cdnUrl: `${CDN_BASE}/aero.css`,
  },
  {
    id: 'ocean',
    name: 'Ocean',
    tagline: 'Deep marine crystal, vivid azure & abyssal glass',
    primaryColor: '#1d4ed8',
    secondaryColor: '#0891b2',
    previewGradient: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #99f6e4 100%)',
    importPath: '@frutiger.js/core/themes/ocean.css',
    cdnUrl: `${CDN_BASE}/ocean.css`,
  },
  {
    id: 'meadow',
    name: 'Meadow',
    tagline: 'Sunny botanical grass, emerald leaf & morning dew',
    primaryColor: '#16a34a',
    secondaryColor: '#059669',
    previewGradient: 'linear-gradient(135deg, #38bdf8 0%, #86efac 55%, #22c55e 100%)',
    importPath: '@frutiger.js/core/themes/meadow.css',
    cdnUrl: `${CDN_BASE}/meadow.css`,
  },
  {
    id: 'sunset',
    name: 'Sunset',
    tagline: 'Warm solar amber, berry dusk & twilight horizon',
    primaryColor: '#e11d48',
    secondaryColor: '#d97706',
    previewGradient: 'linear-gradient(135deg, #f97316 0%, #fbbf24 45%, #38bdf8 100%)',
    importPath: '@frutiger.js/core/themes/sunset.css',
    cdnUrl: `${CDN_BASE}/sunset.css`,
  },
  {
    id: 'vista',
    name: 'Vista Aero',
    tagline: 'Cool slate-cyan, frosted chrome & charcoal glass',
    primaryColor: '#0e7490',
    secondaryColor: '#475569',
    previewGradient: 'linear-gradient(135deg, #0f172a 0%, #0e7490 55%, #22d3ee 100%)',
    importPath: '@frutiger.js/core/themes/vista.css',
    cdnUrl: `${CDN_BASE}/vista.css`,
  },
  {
    id: 'windows7',
    name: 'Windows 7',
    tagline: 'Crystalline acrylic, ice-blue specular & soft silver',
    primaryColor: '#2563eb',
    secondaryColor: '#0284c7',
    previewGradient: 'linear-gradient(135deg, #1d4ed8 0%, #7dd3fc 60%, #ffffff 100%)',
    importPath: '@frutiger.js/core/themes/windows7.css',
    cdnUrl: `${CDN_BASE}/windows7.css`,
  },
] as const;

/**
 * Applies a Frutiger.js theme preset via the `data-fj-theme` attribute.
 * Defaults to `document.documentElement` when in a browser environment.
 */
export function applyFrutigerTheme(theme: FrutigerThemeName, target?: HTMLElement | null): void {
  const el = target ?? (typeof document !== 'undefined' ? document.documentElement : null);
  if (!el) return;
  if (theme === 'aero') {
    el.removeAttribute('data-fj-theme');
  } else {
    el.setAttribute('data-fj-theme', theme);
  }
}

/**
 * Reads the currently active Frutiger.js theme from `data-fj-theme` (defaults to `'aero'`).
 */
export function getActiveFrutigerTheme(target?: HTMLElement | null): FrutigerThemeName {
  const el = target ?? (typeof document !== 'undefined' ? document.documentElement : null);
  const attr = el?.getAttribute('data-fj-theme');
  if (attr && FRUTIGER_THEMES.some(t => t.id === attr)) {
    return attr as FrutigerThemeName;
  }
  return 'aero';
}
