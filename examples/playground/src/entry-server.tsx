import React from 'react';
import { renderToString } from 'react-dom/server';
import { ToastProvider } from '@frutiger.js/react';
import App from './App';

/** Renders the playground to static HTML at build time, so crawlers see real content. */
export function render(): string {
  return renderToString(
    <React.StrictMode>
      <ToastProvider placement="top-right">
        <App />
      </ToastProvider>
    </React.StrictMode>
  );
}
