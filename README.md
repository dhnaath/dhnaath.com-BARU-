# Arka Studio — Binder Kurasi Digital

Situs pribadi ini adalah aplikasi satu halaman berbasis React, TypeScript, dan Vite. Konten navigasi dan halaman disimpan di dalam proyek, dengan dukungan bahasa Indonesia/Inggris, tema terang/gelap, dan tata letak responsif.

## Struktur source

- `src/App.tsx` mengatur state binder, transisi tab, dan komposisi halaman.
- `src/hooks/useBinderInput.ts` menangani navigasi melalui roda mouse, sentuhan, dan tombol Page Up/Page Down.
- `src/components/` berisi komponen antarmuka, tab binder, halaman detail, kontrol, dan tampilan pengalaman.
- `src/data/studioData.ts` menyimpan struktur navigasi serta resolusi URL.
- `src/data/content/` memisahkan konten Tentang Saya, Pustaka, dan Kolaborasi beserta tipe datanya.
- `src/data/typographySystem.ts` mengatur font, warna aksen, dan sistem tipografi per bagian.
- `src/assets/images/` menyimpan gambar lokal yang dipakai situs.

## Menjalankan proyek

Gunakan Node.js 20.19 atau lebih baru, atau versi 22.12 atau lebih baru, lalu jalankan:

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run lint   # pemeriksaan tipe TypeScript
npm run build  # membuat build produksi di dist/
npm run preview
```

Tidak ada kunci API yang diperlukan untuk menjalankan tampilan situs saat ini.
