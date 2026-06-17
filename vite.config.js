import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base: './' keeps asset paths relative so the build also works when hosted
// on a GitHub Pages project subpath (e.g. /vue-rtl-store/).
export default defineConfig({
  base: './',
  plugins: [vue()],
})
