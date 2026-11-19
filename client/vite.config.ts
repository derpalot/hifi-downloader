import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    server: {
        proxy: {
            '/search': 'http://localhost:3000',
            '/download': 'http://localhost:3000',
        }
    },
    plugins: [react(), tailwindcss()],
})
