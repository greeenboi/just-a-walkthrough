import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
	build: {
		copyPublicDir: false,
		lib: {
			entry: {
				"react-walkthrough": path.resolve(__dirname, "src/index.ts"),
				core: path.resolve(__dirname, "src/core.ts"),
				react: path.resolve(__dirname, "src/react.ts"),
				debug: path.resolve(__dirname, "src/debug.ts"),
			},
			name: "WalkthroughLib",
			formats: ["es", "cjs"],
			fileName: (format, entryName) =>
				`${entryName}.${format === "es" ? "js" : "cjs"}`,
		},
		sourcemap: true,
		minify: true,
		// Keep the type declarations emitted to dist/types by `build:types` (tsc), which
		// runs before this step. The `clean` script already empties dist beforehand, so
		// Vite must not wipe it again here.
		emptyOutDir: false,
		rollupOptions: {
			external: ["react", "react-dom"],
		},
	},
});
