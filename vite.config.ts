import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Builds one self-contained HTML file so the demo can be shared as a single page.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
});
