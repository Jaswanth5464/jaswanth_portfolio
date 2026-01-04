
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // If your repository is https://github.com/Jaswanth5464/my-portfolio
  // then base should be '/my-portfolio/'
  // If you are deploying to Jaswanth5464.github.io, then base should be '/'
  base: './', 
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});
