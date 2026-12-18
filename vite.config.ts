import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) {
            return 'vendor-react';
          }
          if (id.includes('/motion/') || id.includes('/framer-motion/') || id.includes('/motion-dom/')) {
            return 'vendor-motion';
          }
          if (id.includes('/@radix-ui/')) {
            return 'vendor-radix';
          }
          if (id.includes('/lucide-react/')) {
            return 'vendor-lucide';
          }
        },
      },
    },
  },
  server: {
    proxy: {
      '/api/google-news-rss': {
        target: 'https://news.google.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/google-news-rss/, '/rss'),
      },
    },
  },
});
