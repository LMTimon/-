import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    noDiscovery: true,
    exclude: ['three', 'topojson-client', 'world-atlas'],
  },
  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-engine': ['three', 'three/examples/jsm/controls/OrbitControls.js'],
          'world-map': ['topojson-client', 'world-atlas/countries-110m.json'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    css: true,
  },
})
