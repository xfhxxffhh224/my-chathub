import react from '@vitejs/plugin-react'
import jotaiDebugLabel from 'jotai/babel/plugin-debug-label'
import jotaiReactRefresh from 'jotai/babel/plugin-react-refresh'
import path from 'path'
import { defineConfig } from 'vite'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig(({ mode }) => {
  return {
    plugins: [
      tsconfigPaths(),
      react({
        babel: {
          plugins: [jotaiDebugLabel, jotaiReactRefresh],
        },
      }),
    ],
    resolve: {
      alias: {
        'webextension-polyfill': path.resolve(__dirname, 'src/web-polyfill.ts'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          app: path.resolve(__dirname, 'app.html'),
        },
      },
      outDir: 'dist-web',
    },
    esbuild: {
      drop: mode === 'production' ? ['debugger'] : [],
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
    },
  }
})
