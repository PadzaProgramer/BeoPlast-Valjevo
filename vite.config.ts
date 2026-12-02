import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  // Relative base so the build works from a project subpath (GitHub Pages).
  base: './',
  plugins: [react(), tailwindcss()],
});
