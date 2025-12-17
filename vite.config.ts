import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Le base: './' est CRUCIAL pour les hébergements FTP classiques.
  // Il transforme les chemins absolus (/assets/...) en relatifs (./assets/...)
  base: './', 
  build: {
    outDir: 'dist',
    sourcemap: false,
    emptyOutDir: true,
  }
});