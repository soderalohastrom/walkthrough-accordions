import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths' // Import the plugin

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths() // Add the plugin here
  ],
  // The resolve.alias section can be removed if tsconfigPaths handles everything
  // For now, let's keep it to see if the plugin overrides or complements it,
  // or remove it if the plugin is sufficient.
  // For maximum cleanliness, if tsconfigPaths works, we should remove the manual alias.
  // Let's remove it for now to ensure tsconfigPaths is doing the work.
  // resolve: {
  //   alias: {
  //     "@": path.resolve(path.dirname(new URL(import.meta.url).pathname), "./src"),
  //   },
  // },
})