import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 'base: "./"' is great for GitHub Pages sub-folders, 
  // and Vercel handles relative paths perfectly.
  base: './',
  define: {
    // This allows the app to access the API key set in Vercel/GitHub secrets
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});