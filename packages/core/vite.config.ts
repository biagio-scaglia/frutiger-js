import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, readdirSync } from 'fs';

/**
 * Copies standalone Bootswatch-style theme stylesheets into dist/themes/
 * so CDN and direct CSS consumers can link individual themes without bundling.
 */
function copyThemesPlugin(): Plugin {
  return {
    name: 'copy-frutiger-themes',
    closeBundle() {
      const srcDir = resolve(__dirname, 'src/themes');
      const outDir = resolve(__dirname, 'dist/themes');
      mkdirSync(outDir, { recursive: true });
      for (const file of readdirSync(srcDir)) {
        if (file.endsWith('.css') && file !== 'themes.css') {
          copyFileSync(resolve(srcDir, file), resolve(outDir, file));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [copyThemesPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'FrutigerCore',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: assetInfo => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'styles.css';
          }
          return '[name].[ext]';
        },
      },
    },
  },
});
