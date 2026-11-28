import { describe, it, expect, beforeEach } from 'vitest';
import {
  FRUTIGER_THEMES,
  applyFrutigerTheme,
  getActiveFrutigerTheme,
} from './themes';

describe('Frutiger.js Theme Registry & Helpers', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-fj-theme');
  });

  it('exposes all 6 theme presets with CDN and import metadata', () => {
    const ids = FRUTIGER_THEMES.map(t => t.id);
    expect(ids).toEqual(['aero', 'ocean', 'meadow', 'sunset', 'vista', 'windows7']);
    for (const theme of FRUTIGER_THEMES) {
      expect(theme.importPath).toBe(`@frutiger.js/core/themes/${theme.id}.css`);
      expect(theme.cdnUrl).toContain(`/themes/${theme.id}.css`);
    }
  });

  it('applies and reads data-fj-theme on the target element', () => {
    expect(getActiveFrutigerTheme()).toBe('aero');

    applyFrutigerTheme('ocean');
    expect(document.documentElement.getAttribute('data-fj-theme')).toBe('ocean');
    expect(getActiveFrutigerTheme()).toBe('ocean');

    applyFrutigerTheme('aero');
    expect(document.documentElement.hasAttribute('data-fj-theme')).toBe(false);
    expect(getActiveFrutigerTheme()).toBe('aero');
  });
});
