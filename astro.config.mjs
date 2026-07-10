import { defineConfig } from 'astro/config';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
const uiLib = path.resolve(root, '../../ui-library');

export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
  server: {
    port: parseInt(process.env.DEV_PORT || '4322'),
    host: true,
    https: process.env.DEV_HTTPS === '1',
  },
  vite: {
    css: { devSourcemap: true },
    resolve: {
      alias: {
        '@cng/ui': uiLib,
      },
    },
  },
});
