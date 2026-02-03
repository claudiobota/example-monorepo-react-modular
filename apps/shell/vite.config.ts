import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      react: path.resolve(__dirname, '../../node_modules/react'),
'react-dom': path.resolve(__dirname, '../../node_modules/react-dom'),
  },
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) return 'vendor';
          if (id.includes('@repo/apac-app') || id.includes('apps/apac-app')) return 'apac-app';
          if (id.includes('@repo/ch-app') || id.includes('apps/ch-app')) return 'ch-app';
        },
      },
    },
  },
  optimizeDeps: {
    include: ['@repo/config', '@repo/hooks', '@repo/apac-app', '@repo/ch-app', 'react', 'react-dom'],
  },
});
