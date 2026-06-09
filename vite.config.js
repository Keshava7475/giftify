import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    allowedHosts: [
      "hampshire-welfare-rangers-workshops.trycloudflare.com",
    ],
  },
})