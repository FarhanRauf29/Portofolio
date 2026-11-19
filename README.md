# Portfolio Farhan Ra'uf Jufadli

Stack: React + Vite + Tailwind CSS + Framer Motion

## Menjalankan
    npm install
    npm run dev      # buka http://localhost:5173
    npm run build    # hasil di folder dist

## Kustomisasi
- Semua data (profil, proyek, sertifikat, tech stack) ada di `src/data.js`
- Foto profil: simpan sebagai `public/profile.jpg` (jika tidak ada, tampil inisial FR)
- CV: `public/CV_Farhan_Rauf_Jufadli.docx` (ganti dengan PDF jika punya, lalu ubah `cv` di data.js)
- Form kontak: tanpa konfigurasi akan membuka aplikasi email. Untuk kirim langsung, buat form di formspree.io lalu buat file `.env` berisi `VITE_FORMSPREE_ID=idformmu`

## Deploy
Push ke GitHub, import di vercel.com (preset Vite), lalu Deploy.
