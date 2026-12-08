import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  build: {
    license: true,
    rollupOptions: {
      input: "src/main.tsx",
      output: {
        // public/index.html is the Unity WebGL template page and loads these fixed names.
        entryFileNames: "ui/app.js",
        chunkFileNames: "ui/assets/[name]-[hash].js",
        assetFileNames: (asset) =>
          asset.names.some((name) => name.endsWith(".css"))
            ? "ui/app.css"
            : "ui/assets/[name]-[hash][extname]",
      },
    },
  },
});
