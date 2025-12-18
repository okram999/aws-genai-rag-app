import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Performance optimizations
  build: {
    // Enable code splitting and chunk optimization
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // Vendor chunks for better caching
          'react-vendor': ['react', 'react-dom'],
          'aws-vendor': ['aws-amplify', '@aws-amplify/ui-react'],
          // Separate chunk for large components
          'components': [
            './frontend/components/ChatInterface',
            './frontend/components/AuthPage',
            './frontend/components/UserProfile'
          ],
          // Services and utilities
          'services': [
            './frontend/services/AuthService',
            './frontend/services/ChatService',
            './frontend/services/ErrorHandler'
          ]
        },
        // Optimize chunk file names for caching
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId
            ? chunkInfo.facadeModuleId.split('/').pop()?.replace('.tsx', '').replace('.ts', '')
            : 'chunk';
          return `js/${facadeModuleId}-[hash].js`;
        },
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || [];
          const ext = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext || '')) {
            return `images/[name]-[hash][extname]`;
          }
          if (/css/i.test(ext || '')) {
            return `css/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        }
      }
    },
    
    // Optimize bundle size
    target: 'esnext',
    minify: 'esbuild',
    
    // Enable source maps for debugging (disable in production)
    sourcemap: process.env.NODE_ENV !== 'production',
    
    // Optimize chunk size warnings
    chunkSizeWarningLimit: 1000,
    
    // Enable CSS code splitting
    cssCodeSplit: true,
    
    // Optimize asset inlining
    assetsInlineLimit: 4096, // 4KB
  },
  
  // Development server optimizations
  server: {
    // Optimize HMR
    hmr: {
      overlay: true,
    },
    
    // Enable compression
    middlewareMode: false,
  },
  
  // Dependency optimization
  optimizeDeps: {
    // Pre-bundle dependencies for faster dev server startup
    include: [
      'react',
      'react-dom',
      'aws-amplify',
      '@aws-amplify/ui-react'
    ],
    // Exclude large dependencies that don't need pre-bundling
    exclude: []
  },
  
  // Asset handling optimizations
  assetsInclude: ['**/*.woff', '**/*.woff2'],
  
  // Path resolution for cleaner imports
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'frontend/components'),
      '@services': resolve(__dirname, 'frontend/services'),
      '@contexts': resolve(__dirname, 'frontend/contexts'),
      '@types': resolve(__dirname, 'frontend/types'),
      '@hooks': resolve(__dirname, 'frontend/hooks'),
      '@utils': resolve(__dirname, 'frontend/utils'),
    }
  },
  
  // Environment variables
  define: {
    // Enable production optimizations
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  
  // CSS optimizations
  css: {
    // Enable CSS modules
    modules: {
      localsConvention: 'camelCase',
    },
    // PostCSS optimizations
    postcss: {},
    // CSS preprocessing optimizations
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`
      }
    }
  },
  
  // Preview server configuration
  preview: {
    port: 3000,
    strictPort: true,
    headers: {
      // Security headers for preview
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
    }
  }
})
