import { defineConfig } from 'vite'
import react from "@vitejs/plugin-react";
import fs from 'fs'
import path from 'path'

const srcDir = path.resolve(__dirname, 'src')

// Build every .html file directly inside src/, so no page is missed or listed by mistake
const pages = Object.fromEntries(
  fs.readdirSync(srcDir)
    .filter((file) => file.endsWith('.html'))
    .map((file) => [path.parse(file).name, path.join(srcDir, file)])
)

export default defineConfig({
  base: '/', // Important for GitHub Pages!
  root: 'src',
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: true,
    minify: 'esbuild', // Use esbuild for minification (default)
    assetsDir: 'assets',
    rollupOptions: {
      input: pages,
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]' // Hashing for cache busting
      }
    }
  },
  resolve: {
    alias: {
      '@': srcDir, // Optional alias for cleaner imports
    }
  }
})