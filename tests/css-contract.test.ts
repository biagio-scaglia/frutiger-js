import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const coreDir = path.resolve(__dirname, '../packages/core/src');
const css = (file: string) => fs.readFileSync(path.join(coreDir, file), 'utf-8');

describe('CSS backing for React props', () => {
  it('lets Stack direction="row" override the column default', () => {
    expect(css('utilities/utilities.css')).toMatch(
      /\.fj-stack\.fj-flex-row\s*\{\s*flex-direction: row;/
    );
  });

  it.each(['aero', 'sky', 'grass', 'glass'])('styles StatCard variant %s', variant => {
    expect(css('components/stat-card.css')).toContain(`.fj-stat-card--${variant}`);
  });

  it.each(['no-border', 'blur-sm', 'blur-md', 'blur-lg', 'blur-xl'])(
    'styles Glass %s',
    modifier => {
      expect(css('primitives/primitives.css')).toContain(`.fj-aero-surface--${modifier}`);
    }
  );

  it('disables the new indeterminate animations for reduced motion', () => {
    expect(css('components/progress.css')).toMatch(/prefers-reduced-motion: reduce/);
  });

  it.each(['aero', 'ocean', 'meadow', 'sunset', 'vista', 'windows7'])(
    'provides Bootswatch-style standalone theme CSS for %s',
    theme => {
      const themeCss = css(`themes/${theme}.css`);
      expect(themeCss).toContain(`@layer fj.themes`);
      expect(themeCss).toContain(`[data-fj-theme='${theme}']`);
      expect(themeCss).toContain('--fj-theme-wallpaper');

      if (theme !== 'aero') {
        expect(css('themes/themes.css')).toContain(`[data-fj-theme='${theme}']`);
      }

      const coreDistDir = path.resolve(__dirname, '../packages/core/dist');
      if (fs.existsSync(coreDistDir)) {
        const distThemePath = path.resolve(coreDistDir, `themes/${theme}.css`);
        expect(fs.existsSync(distThemePath)).toBe(true);
      }
    }
  );
});
