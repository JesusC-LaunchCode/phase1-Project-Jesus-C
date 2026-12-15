import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  base:"/phase1-Project-Jesus-C/",
  plugins: [react()],
  Server: {
    watch: {
    devtools: false,

    },
  },
});
