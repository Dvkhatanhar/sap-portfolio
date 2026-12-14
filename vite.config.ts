import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Shown in the footer as "Last updated", so visitors can see the profile is current.
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
});
