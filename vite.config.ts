import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return
          }

          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/')
          ) {
            return 'react-vendor'
          }

          if (
            id.includes('node_modules/@mui') ||
            id.includes('node_modules/@emotion')
          ) {
            return 'mui-vendor'
          }

          if (id.includes('node_modules/@radix-ui')) {
            return 'radix-vendor'
          }

          if (
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/@remix-run')
          ) {
            return 'router-vendor'
          }

          if (
            id.includes('node_modules/recharts') ||
            id.includes('node_modules/victory-vendor')
          ) {
            return 'charts-vendor'
          }

          if (
            id.includes('node_modules/react-dnd') ||
            id.includes('node_modules/dnd-core') ||
            id.includes('node_modules/@react-dnd')
          ) {
            return 'dnd-vendor'
          }

          if (
            id.includes('node_modules/lodash') ||
            id.includes('node_modules/dayjs') ||
            id.includes('node_modules/date-fns')
          ) {
            return 'date-utils-vendor'
          }
        },
      },
    },
  },
})
