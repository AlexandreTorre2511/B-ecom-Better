import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le site est servi par GitHub Pages sous /B-ecom-Better/.
// Avec un nom de domaine, remplacer par '/' (et ORIGIN dans src/config.js).
export default defineConfig({
  plugins: [react()],
  base: '/B-ecom-Better/',
});
