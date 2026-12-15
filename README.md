# Interactive Birthday Journey Card

Website kartu ucapan ulang tahun interaktif berbasis **React + TypeScript + Vite** dengan pengalaman **Horizontal Scroll** untuk seluruh chapter cerita dan **Vertical Scroll** khusus saat memasuki bagian **Credits**. Dirancang menggunakan kombinasi **Minimalist UI**, **Claymorphism**, dan **Glassmorphism** berbasis warna solid dengan aksen utama `#fbc40f`.

---

## Sorotan Fitur

- **Hybrid Scroll Storytelling**: Chapter `01` hingga `07` berjalan secara horizontal dari kiri ke kanan, lalu berlanjut scroll vertikal ke bawah saat memasuki halaman **Credits**.
- **Efek Kartu Muncul ke Permukaan**: Setiap perpindahan section menggunakan animasi GSAP `ScrollTrigger` (`scale`, `y`, `opacity`) sehingga section berikutnya terasa muncul halus ke permukaan di atas latar stage.
- **Transisi Tema Seperti Tetesan Air**: Pergantian tema **Light (default)** dan **Dark** memanfaatkan View Transitions API dengan ekspansi `clip-path` melingkar tepat dari titik klik tombol tema.
- **Tanpa Navbar, Header, dan Footer**: Tata letak bersih satu layar penuh (`100dvh`) tanpa navigasi atau bar tambahan yang mengganggu fokus konten.
- **Navigasi Keyboard & Mouse/Touch**:
  - `Mouse Wheel` / `Touchpad` / `Touch Swipe`: gulir mulus dengan inersia **Lenis**.
  - `ArrowUp` & `ArrowLeft`: geser ke section sebelumnya (kiri / atas).
  - `ArrowDown` & `ArrowRight`: geser ke section berikutnya (kanan / bawah).
- **Fullscreen Gate Khusus Desktop**: Pada perangkat desktop, scroll dan navigasi arrow dikunci dengan modal ajakan masuk mode layar penuh (`Fullscreen API` / `F11`) terlebih dahulu agar pengalaman visual penuh satu layar terjaga. Perangkat mobile otomatis melewati gate ini.
- **Galeri Sosmed Landscape & Credits Terpusat**: Chapter `05` menampilkan galeri foto lanskap (`16:9` WebP) dari `public/sosmed/`, sedangkan bagian **Credits** menampilkan foto profil lingkaran dari `public/creadits/`, nama pembuat, tanggal pembuatan, serta tautan Instagram, TikTok, dan YouTube.

---

## Konsep & Penjelasan UI

Pendekatan antarmuka pada proyek ini menggabungkan tiga gaya desain secara seimbang agar tetap ringan, ekspresif, namun tidak berlebihan:

### 1. Minimalist UI (Full-Viewport Editorial)
- Konten teks pada tiap chapter ditampilkan langsung di atas kanvas layar penuh (`clay-stage-sheet`) tanpa membungkus paragraf ke dalam card kotak yang sempit.
- Tipografi mengandalkan font sistem geometris (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`) agar tidak terjadi *render-blocking* dari pengunduhan font eksternal serta menjaga **CLS = 0**.
- Tidak ada navbar, header, footer, maupun garis timeline dekoratif yang memecah ruang pandang.

### 2. Claymorphism (Kedalaman Taktil Tanpa Gradasi)
- Karakteristik Claymorphism hadir lewat kombinasi bayangan luar lembut dan *inner highlight/shadow* (`--clay-outer-shadow`, `--clay-inner-shadow`, `--clay-amber-shadow`, `--clay-pill-shadow`) pada:
  - Lembar stage utama tiap section (`clay-stage-sheet`) yang muncul ke permukaan saat berpindah slide.
  - Tombol aksi, badge sorotan, dan bingkai cincin avatar (`clay-amber-pill`, `clay-surface-pill`).
  - Bingkai kartu galeri foto pada Chapter `05` (`clay-photocard-frame`).
- Tidak ada efek `:hover` pada card atau box agar elemen kartu tetap tenang dan konsisten di desktop maupun mobile.

### 3. Glassmorphism (Transparansi Terfokus)
- Efek kaca buram (`backdrop-filter: blur(...)`) hanya dipakai secara selektif pada elemen mengambang dan aksen ringan agar tetap optimal untuk GPU seluler:
  - Modal peringatan fullscreen (`clay-glass-modal`).
  - Tombol toggle tema Light/Dark mengambang di pojok kanan atas.
  - Pill tag informasi ringan (`clay-glass-pill`).

### 4. Palet Warna Solid (`#fbc40f`)
Seluruh styling menggunakan **warna solid murni** tanpa `linear-gradient`, `radial-gradient`, maupun `conic-gradient`:

| Token CSS | Light Mode (Default) | Dark Mode | Fungsi |
| :--- | :--- | :--- | :--- |
| `--stage-backdrop` | `#e9e2d0` | `#0b0c10` | Latar belakang stage di balik kartu section |
| `--canvas-bg` | `#f7f4ec` | `#121318` | Permukaan utama tiap lembar section |
| `--canvas-accent-soft` | `#ede6d4` | `#1b1d25` | Permukaan pill dan aksen netral |
| `--brand-amber` | `#fbc40f` | `#fbc40f` | Warna aksen utama (CTA, badge, aksen bentuk) |
| `--ink-primary` | `#16161a` | `#f5f5f7` | Teks judul dan isi utama |
| `--ink-secondary` | `#484a56` | `#c0c2ce` | Teks pendukung dan keterangan |

---

## Arsitektur Animasi & Performa

- **Lenis (`lenis`) + GSAP ScrollTrigger (`gsap`)**:
  - `Lenis` menangani kehalusan input scroll vertikal, horizontal gesture (`gestureOrientation: 'both'`), dan sentuhan mobile, lalu disinkronkan langsung ke `gsap.ticker` dan `ScrollTrigger.update()`.
  - Stage utama ditempatkan tetap pada `fixed inset-0 h-dvh w-screen`, sementara tinggi scroll dikontrol oleh `scrollDriverRef`. Pendekatan ini mencegah efek blank ketika pengguna keluar dari mode fullscreen (`ESC`).
  - Lapisan dekoratif latar (`AmbientJourneyShapes`) dan nomor chapter bergerak dengan *parallax* ringan (`data-parallax-accent`), dan seluruh animasi hanya memanipulasi properti *GPU-composited* (`transform`, `opacity`, `clip-path`).
- **Motion (`motion/react`)**:
  - Menangani transisi masuk konten di dalam section dengan kurva `[0.22, 1, 0.36, 1]` dan dibungkus `<MotionConfig reducedMotion="user">` agar otomatis menghormati preferensi *reduced motion* sistem pengguna.
- **Optimasi PageSpeed**:
  - Aset foto lokal berformat `.webp` disertai atribut `width` dan `height` eksplisit untuk mencegah *Cumulative Layout Shift*.
  - Tidak ada font eksternal atau aset video berat yang menghambat *First Contentful Paint* / *Largest Contentful Paint*.

---

## Tech Stack

- **Framework**: React `19.3.1`, TypeScript `~7.0.2`, Vite `^8.4.3` + `babel-plugin-react-compiler`
- **Styling**: Tailwind CSS `^4.3.5` (`@tailwindcss/vite`)
- **Scroll & Animasi**: `gsap` (`^3.15.1` + `ScrollTrigger`), `lenis` (`^1.3.30`), `motion` (`^14.14.0` via `motion/react`)
- **Ikon**: `lucide-react` (`^1.91.0`) & ikon vektor SVG solid kustom
- **Linter**: `oxlint` (`^1.97.0`)

---

## Struktur Proyek

```text
birthday-pages/
├── public/
│   ├── creadits/
│   │   └── profile-creadits.webp    # Foto profil lingkaran pada bagian Credits (1080x1080)
│   ├── sosmed/
│   │   ├── instagram.webp           # Foto galeri Instagram (1920x1080)
│   │   ├── tiktok.webp              # Foto galeri TikTok (1920x1080)
│   │   └── youtube.webp             # Foto galeri YouTube (1920x1080)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AmbientJourneyShapes.tsx      # Bentuk solid dekoratif parallax
│   │   ├── BirthdayJourneyApp.tsx        # Komponen root stage horizontal + vertikal
│   │   ├── CreditsClosingSection.tsx     # Section Credits vertikal (foto circle, nama, tanggal, sosmed)
│   │   ├── FullscreenPromptModal.tsx     # Peringatan fullscreen desktop
│   │   ├── InfluencerShowcaseSection.tsx # Chapter 05 galeri foto sosmed landscape
│   │   ├── MilestoneGlyph.tsx            # Pembungkus ikon tiap chapter
│   │   ├── MilestoneSectionCard.tsx      # Layout full-viewport Chapter 01–04, 06–07
│   │   ├── SocialPlatformGlyph.tsx       # Ikon SVG solid Instagram, TikTok, YouTube
│   │   └── ThemeToggleButton.tsx         # Tombol mengambang ganti tema Light/Dark
│   ├── constants/
│   │   └── motionPresets.ts              # Preset animasi Motion
│   ├── data/
│   │   └── birthdayContent.ts            # Seluruh teks ucapan, daftar chapter, sosmed, dan credits
│   ├── hooks/
│   │   ├── useFullscreenGate.ts          # Manajemen Fullscreen API & fallback
│   │   ├── useHorizontalJourney.ts       # Engine GSAP ScrollTrigger + Lenis + navigasi arrow
│   │   ├── useThemePreference.ts         # Pengelola tema Light/Dark + View Transitions droplet
│   │   └── useViewportDevice.ts          # Deteksi viewport mobile vs desktop
│   ├── App.css                           # Konfigurasi Tailwind v4, token warna solid, kelas Clay & Glass
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Cara Menjalankan di Lokal

1. **Clone repositori ini**:
   ```bash
   git clone https://github.com/rozirwobari/birthday-pages.git
   cd birthday-pages
   ```

2. **Install dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan server development**:
   ```bash
   npm run dev
   ```

4. **Linter, type-check, dan build produksi**:
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

> **Catatan**: Konfigurasi `tsconfig.app.json` mengaktifkan `noUnusedLocals` dan `noUnusedParameters`. Jika Anda meng-comment bagian JSX tertentu di komponen, pastikan import atau variabel yang tidak lagi dipakai ikut dibersihkan sebelum menjalankan `npm run build`.

---

## Kustomisasi Konten

- **Teks Ucapan, Link Sosmed, & Credits**: Ubah objek `BIRTHDAY_JOURNEY_CONFIG` di [`src/data/birthdayContent.ts`](src/data/birthdayContent.ts).
- **Foto Galeri Sosmed**: Ganti file `.webp` berasio `16:9` di folder [`public/sosmed/`](public/sosmed).
- **Foto Profil Credits**: Ganti gambar persegi (`1:1`) di [`public/creadits/profile-creadits.webp`](public/creadits/profile-creadits.webp).
- **Warna Solid & Bayangan Claymorphism**: Sesuaikan variabel CSS `:root` dan `.dark` di [`src/App.css`](src/App.css).