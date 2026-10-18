import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // MediaPipe ships pre-built ESM bundles; Vite must not try to re-bundle them
    exclude: ['@mediapipe/tasks-vision'],
  },
  server: {
    headers: {
      // Required for cross-origin isolation in local dev (SharedArrayBuffer / WASM threads)
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
})
