import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const plugins = [react()];

  // Enable bundle analysis via: npm run analyze
  if (mode === 'analyze') {
    const { visualizer } = await import('rollup-plugin-visualizer');
    plugins.push(
      visualizer({
        filename: 'stats.html',
        template: 'treemap',
        gzipSize: true,
        brotliSize: true,
        open: false,
      })
    );
  }
  return {
    plugins,
    server: {
      port: 3100,
      open: true,
      proxy: {
        '/api': {
          target: 'http://localhost:82',
          changeOrigin: true,
          secure: false,
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      assetsDir: 'static',
      sourcemap: mode === 'analyze' || env.VITE_BUILD_SOURCEMAP === 'true',
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        plugins: mode === 'analyze' ? [] : [],
        output: {
          manualChunks: (id) => {
            if (!id.includes('node_modules')) return undefined;

            if (
              id.includes('/node_modules/react/') ||
              id.includes('/node_modules/react-dom/') ||
              id.includes('/node_modules/react-router/') ||
              id.includes('/node_modules/react-router-dom/')
            ) {
              return 'react-vendor';
            }

            if (
              id.includes('/node_modules/antd/')
            ) {
              return 'antd-vendor';
            }

            if (
              id.includes('/node_modules/rc-') ||
              id.includes('/node_modules/@rc-component/')
            ) {
              return 'antd-vendor';
            }

            if (id.includes('/node_modules/@tanstack/react-query/')) {
              return 'query-vendor';
            }

            return undefined;
          },
          assetFileNames: assetInfo => {
            const info = assetInfo.name.split('.');
            const ext = info[info.length - 1];
            if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(assetInfo.name)) {
              return `static/images/[name]-[hash][extname]`;
            }
            return `static/${ext}/[name]-[hash][extname]`;
          },
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          // additionalData removed - using @use statements in files directly
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'antd'],
    },
  };
});
