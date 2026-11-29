import { defineConfig } from 'vite' // Ambil helper untuk menulis konfigurasi Vite.
import react from '@vitejs/plugin-react' // Aktifkan dukungan JSX dan React Fast Refresh.

export default defineConfig({
  plugins: [react()], // Gunakan plugin React saat pengembangan dan build.
})
