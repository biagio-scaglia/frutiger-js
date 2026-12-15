import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ mode, isSsrBuild }) => {
  const isProd = mode === 'production';
  return {
    base: process.env.VITE_BASE_PATH || (isProd ? '/frutiger-js/' : '/'),
    plugins: [react()],
    resolve: {
      alias: {
        '@frutiger.js/core/styles.css': resolve(__dirname, '../../packages/core/src/index.css'),
        '@frutiger.js/core': resolve(__dirname, '../../packages/core/src/index.css'),
        '@frutiger.js/react': resolve(__dirname, '../../packages/react/src/index.ts'),
        '@frutiger-js/core/styles.css': resolve(__dirname, '../../packages/core/src/index.css'),
        '@frutiger-js/core': resolve(__dirname, '../../packages/core/src/index.css'),
        '@frutiger-js/react': resolve(__dirname, '../../packages/react/src/index.ts'),
      },
    },
    build: {
      target: 'esnext',
      minify: 'esbuild',
      cssMinify: true,
      rollupOptions: isSsrBuild
        ? {}
        : {
            output: {
              manualChunks: {
                'vendor-react': ['react', 'react-dom'],
              },
            },
          },
    },
    server: {
      port: 3000,
      open: true,
    },
  };
});
