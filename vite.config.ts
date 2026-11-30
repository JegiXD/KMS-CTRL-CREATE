import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.CF_PAGES === '1' ? '/' : '/KMS-CTRL-CREATE/',
  plugins: [react()],
});
