# 🎬 MovieMood — Discover Films by Mood

Aplikasi React untuk menemukan rekomendasi film berdasarkan suasana hati (mood).

## Struktur Proyek

```
MovieMood/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Header + navigasi (Semantic HTML)
│   │   ├── MovieCard.jsx        # Kartu film individual
│   │   └── LoadingIndicator.jsx # Indikator loading (Conditional Rendering)
│   ├── data/
│   │   └── movies.js            # Data 40 film lokal
│   ├── pages/
│   │   ├── Home.jsx             # Halaman utama (useState, useEffect, Axios)
│   │   ├── Favorites.jsx        # Halaman favorit (useState, useEffect, Axios)
│   │   └── About.jsx            # Halaman tentang (useState, Conditional Rendering)
│   ├── App.jsx                  # Root komponen + routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Teknologi yang Digunakan

- **React 18** — Library UI utama
- **React Router DOM v6** — Routing antar halaman
- **Axios** — HTTP client untuk mengambil data dari Public API
- **Tailwind CSS** — Framework CSS untuk styling responsif
- **Vite** — Build tool modern
- **JSONPlaceholder** — Public API untuk data dummy

## Konsep React yang Diterapkan

### 1. useState
- `activeMood` — filter mood film aktif
- `searchQuery` — query pencarian
- `favIds` — daftar ID film favorit
- `apiMovies`, `apiLoading`, `apiError` — state data dari API

### 2. useEffect
- Load favorit dari `localStorage` saat komponen mount
- Fetch data dari JSONPlaceholder API menggunakan Axios
- Dependency array `[]` untuk side-effect sekali jalan

### 3. Conditional Rendering
- Tampilkan loading indicator saat data sedang diambil
- Tampilkan pesan error jika request gagal
- Tampilkan konten berdasarkan tab aktif (About page)
- Tampilkan badge favorit hanya pada film yang difavoritkan

### 4. Axios & Data Integration
- `GET /photos?_limit=12` — galeri foto (Home page)
- `GET /users` — data pengguna (Favorites page)
- `GET /posts?_limit=12` — postingan terbaru (About page)
- `Promise.all` untuk multiple parallel requests (About page)

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## UTS ST084 — Pemrograman Web
Universitas AMIKOM Yogyakarta — Semester Genap 2025/2026
