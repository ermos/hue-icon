import { defineConfig } from "vite";

export default defineConfig({
  // Icons are plain .js files containing JSX.
  esbuild: { loader: "jsx", include: /src\/.*\.js$/, exclude: [] },
  build: {
    minify: false,
    sourcemap: true,
    lib: {
      entry: "src/index.js",
      formats: ["es", "cjs"],
      fileName: format => (format === "es" ? "index.modern.js" : "index.js")
    },
    rollupOptions: { external: ["react"] }
  }
});
