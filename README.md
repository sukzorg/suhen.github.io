# Portfolio — Suhendro Purnomo

## Struktur Folder

```
portfolio/
├── index.html                  ← File utama website
├── css/
│   └── style.css               ← Semua custom CSS
├── js/
│   └── main.js                 ← Semua JavaScript + Tailwind config
├── assets/
│   ├── images/
│   │   └── profile.jpg         ← ⬅ TARUH FOTO PROFIL DI SINI
│   └── photos/
│       ├── foto1.jpg           ← ⬅ Foto Unsplash: -pz4fjJxUGA
│       ├── foto2.jpg           ← ⬅ Foto Unsplash: eQKo_NynzBc
│       ├── foto3.jpg           ← ⬅ Foto Unsplash: K_oaiOEykYI
│       └── foto4.jpg           ← ⬅ Foto Unsplash: v5zsyQIDRnA
└── README.md
```

## Cara Menambahkan Foto

### Foto Profil
1. Siapkan foto dalam format `.jpg` atau `.png`
2. Rename menjadi `profile.jpg`
3. Letakkan di folder `assets/images/`

### Foto Gallery (Karya Fotografi)
1. Download foto dari Unsplash akun Anda
2. Rename sesuai urutan: `foto1.jpg`, `foto2.jpg`, `foto3.jpg`, `foto4.jpg`
3. Letakkan di folder `assets/photos/`

> Jika foto tidak ditemukan, website otomatis menampilkan gambar fallback dari Unsplash CDN.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misal: `suhendro-portfolio`)
2. Upload seluruh isi folder ini ke repository
3. Buka **Settings → Pages → Source → Deploy from branch → main**
4. Website live di: `https://[username].github.io/suhendro-portfolio`

## Update CV/PDF

Link download CV ada di `index.html`, cari baris:
```
https://drive.google.com/uc?export=download&id=1r5vU1SGUS36fTwUHJFst8shHzzASDIQT
```
Ganti `id=...` dengan File ID baru jika CV diperbarui.
