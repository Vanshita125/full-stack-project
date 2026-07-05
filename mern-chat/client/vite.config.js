import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true,
    proxy: {
      '/test':     { target: 'http://localhost:4040', changeOrigin: true },
      '/messages': { target: 'http://localhost:4040', changeOrigin: true },
      '/people':   { target: 'http://localhost:4040', changeOrigin: true },
      '/profile':  { target: 'http://localhost:4040', changeOrigin: true },
      '/login':    { target: 'http://localhost:4040', changeOrigin: true },
      '/logout':   { target: 'http://localhost:4040', changeOrigin: true },
      '/register': { target: 'http://localhost:4040', changeOrigin: true },
      '/uploads':  { target: 'http://localhost:4040', changeOrigin: true },
      '/ws': {
        target: 'ws://localhost:4040',
        ws: true,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ws/, ''),
      },
    },
  },
})
