# Weather Vibe ☁️

Project iseng 2 hari untuk eksplorasi **state-driven UI** di frontend.

## Ide
Data cuaca eksternal (Open-Meteo) dipetakan ke design token — warna, emoji, dan saran aktivitas — sehingga seluruh UI berubah mood berdasarkan kondisi cuaca.

## Yang saya eksplor
- Async data fetching + loading/error state
- Pemisahan mapping WMO weather code → design token (`lib/themes.js`)
- Transisi tema dengan Tailwind gradient + duration
- Aksesibilitas dasar (label, kontras)

## Trade-off & yang belum selesai
- Belum ada caching — fetch ulang tiap ganti kota
- Belum ada geolocation otomatis
- Animasi transisi masih CSS murni; mau coba Framer Motion
- Belum ada unit test

## Stack
Vite + React + Tailwind CSS v4 + Open-Meteo API (no key)

## Jalankan
npm install && npm run dev