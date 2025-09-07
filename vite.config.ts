import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// https://vite.dev/config/
const config = defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths(), tanstackRouter({
    target: 'react',
    autoCodeSplitting: true,
  }),],
})

export default config
