import { StrictMode } from 'react' // Aktifkan pemeriksaan tambahan React saat pengembangan.
import { createRoot } from 'react-dom/client' // Siapkan API untuk memasang aplikasi React.
import './index.css' // Muat gaya dasar sebelum gaya halaman kasir.
import App from './App.jsx' // Ambil komponen utama aplikasi kasir.

createRoot(document.getElementById('root')).render( // Pasang aplikasi ke elemen root HTML.
  <StrictMode>
    <App /> {/* Tampilkan seluruh antarmuka kasir. */}
  </StrictMode>,
)
