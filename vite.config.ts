import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
const config = defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		tsconfigPaths(),
		tanstackRouter({
			target: "react",
			autoCodeSplitting: true,
		}),
	],
});

export default config;
