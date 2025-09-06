import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vite.dev/config/
const config = defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
})

export default config
