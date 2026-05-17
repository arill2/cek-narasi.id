<div align="center">

# 🔍 CekNarasi.id

**Platform Verifikasi Berita Berbasis AI untuk Indonesia**

*Memutus Rantai Misinformasi — Satu Klaim dalam Satu Waktu*

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite)](https://vite.dev)
[![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square)](https://gsap.com)
[![Groq](https://img.shields.io/badge/Groq_AI-LLaMA_3.3_70B-F55036?style=flat-square)](https://groq.com)
[![License](https://img.shields.io/badge/License-MIT-D4FF33?style=flat-square)](#)

</div>

---

## 📖 Tentang Proyek

**CekNarasi.id** adalah platform *fact-checking* modern yang memanfaatkan kecerdasan buatan untuk memverifikasi klaim dan narasi berita secara instan. Dirancang khusus untuk **jurnalis profesional** dan **masyarakat umum Indonesia**, platform ini menyilangkan setiap klaim dengan **10+ sumber media terpercaya** Indonesia secara real-time dan menyajikan hasilnya dalam bentuk **visualisasi grafik interaktif** yang mudah dipahami.

Platform ini dibangun dengan estetika **Brutalist Editorial** — desain bertekstur tinggi, kontras kuat, dan tipografi dramatis — yang sesuai untuk audiens yang membutuhkan keterbacaan tinggi dan tampilan yang profesional.

---

## ✨ Fitur Utama

### 🤖 Analisis AI Real-Time
- Menggunakan model **LLaMA 3.3 70B** via **Groq API** untuk analisis fakta secepat kilat
- Mengekstrak klaim utama secara otomatis dan mencocokkannya dengan 10+ sumber media
- Menghasilkan **Confidence Score (0–100%)** dan **kesimpulan naratif** dalam Bahasa Indonesia

### 📊 Graf Verifikasi Interaktif (Forensic Graph)
- Visualisasi hasil analisis sebagai **node graph** yang bisa di-zoom, drag, dan pan
- Node tengah = klaim yang diverifikasi, node sekitar = sumber media dengan status masing-masing
- **Klik node sumber** untuk membuka modal detail: judul berita, analisis AI, dan link artikel asli
- Animasi masuk (entrance animation) yang dramatis saat grafik pertama kali muncul

### 🎭 Animasi Premium (GSAP + Anime.js)
- **Scramble Text** per-huruf pada judul halaman — efek dekripsi neon ala terminal AI
- **SVG Line Drawing** pada hero visual forensik (radar, hexagonal scanner, crosshair)
- **Counter Decryption** pada Confidence Score — angka diacak cepat sebelum terkunci ke nilai asli
- **Smooth scroll sinematik** ditenagai Lenis dengan *lerp* 0.08 dan easing exponential
- **ScrollTrigger reveals** pada semua section saat pertama kali terlihat
- **Page transition** fade-up saat berpindah halaman

### 📰 Marquee Media Partners
- Ticker berjalan halus menampilkan 10 media mitra (Kompas, Tempo, Detik, dll.)
- Diimplementasikan via CSS keyframes — bebas dari masalah HMR Vite

### 📋 Riwayat Verifikasi (Recent Checks)
- Menyimpan **5 verifikasi terakhir** secara otomatis
- Persisten menggunakan **Zustand + localStorage** — tetap ada saat browser di-refresh
- Dibersihkan otomatis setelah melebihi limit 5 (clean slate)

### 🔒 Keamanan (Security-Hardened)
- Sanitasi input user sebelum dikirim ke prompt AI (mencegah *prompt injection*)
- Validasi & sanitasi output AI sebelum dirender (mencegah *XSS dari respons AI*)
- Validasi URL protocol — hanya `http://` dan `https://` yang diizinkan sebagai link
- API key dilindungi via `.env` yang di-gitignore

---

## 🛠️ Tech Stack

### Core Framework
| Teknologi | Versi | Peran |
|---|---|---|
| **React** | 19.x | UI framework |
| **Vite** | 8.x | Build tool & dev server |
| **React Router DOM** | 7.x | Client-side routing |

### AI & Data
| Teknologi | Versi | Peran |
|---|---|---|
| **Groq SDK** | latest | API client untuk LLM inference |
| **LLaMA 3.3 70B** | — | Model AI untuk fact-checking |

### Animasi & Interaksi
| Teknologi | Versi | Peran |
|---|---|---|
| **GSAP** | 3.15 | Animasi struktural, ScrollTrigger, entrance animations |
| **Anime.js** | 3.2.2 | Mikro-animasi: scramble text, SVG drawing, counter decryption |
| **@studio-freight/lenis** | 1.0.42 | Smooth scroll sinematik (lerp-based) |

### Visualisasi Data
| Teknologi | Versi | Peran |
|---|---|---|
| **React Flow** | 11.x | Node graph interaktif untuk hasil verifikasi |

### State Management
| Teknologi | Versi | Peran |
|---|---|---|
| **Zustand** | 5.x | Global state (claim, result, history) |
| **Zustand Persist** | — | Persistensi riwayat ke localStorage |

### Styling
| Teknologi | Versi | Peran |
|---|---|---|
| **Tailwind CSS** | 3.4 | Utility-first CSS framework |
| **Vanilla CSS** | — | Custom animations, keyframes, CSS variables |
| **PostCSS** | 8.x | CSS processing pipeline |

### Tooling
| Teknologi | Versi | Peran |
|---|---|---|
| **ESLint** | 10.x | Linting & code quality |
| **Autoprefixer** | 10.x | Cross-browser CSS compatibility |

---

## 📁 Struktur Proyek

```
CekNarasi.id/
├── public/                   # Static assets
├── src/
│   ├── components/
│   │   ├── graph/            # Node graph components
│   │   │   ├── GraphCanvas.jsx     # React Flow container + animasi
│   │   │   ├── CenterNode.jsx      # Node tengah (klaim)
│   │   │   ├── SourceNode.jsx      # Node sumber media
│   │   │   ├── EdgeConnector.jsx   # Edge/koneksi antar node
│   │   │   └── NodeDetailModal.jsx # Modal popup detail sumber
│   │   ├── homepage/         # Komponen halaman beranda
│   │   │   ├── HeroSection.jsx     # Hero + scramble text + SVG visual
│   │   │   ├── HeroVisual.jsx      # SVG line drawing (radar forensik)
│   │   │   ├── SearchBar.jsx       # Input klaim + validasi
│   │   │   ├── RecentChecks.jsx    # Riwayat 5 verifikasi terakhir
│   │   │   └── HowItWorks.jsx      # Penjelasan cara kerja
│   │   ├── layout/           # Layout komponen
│   │   │   ├── Navbar.jsx          # Navigasi dengan glassmorphism
│   │   │   └── Footer.jsx          # Footer + dev credit glow
│   │   ├── result/           # Komponen halaman hasil cek
│   │   │   ├── ResultLayout.jsx    # Layout 2-kolom (graph + sidebar)
│   │   │   ├── ResultHeader.jsx    # Header dengan klaim & status
│   │   │   ├── ResultSidebar.jsx   # Sidebar panel kanan
│   │   │   ├── ConfidenceScore.jsx # Widget skor + counter animation
│   │   │   ├── AIConclusion.jsx    # Panel kesimpulan AI
│   │   │   └── SourceList.jsx      # Daftar sumber terformat
│   │   └── ui/               # Komponen UI reusable
│   │       ├── AnimeTextScramble.jsx # Efek scramble per-huruf
│   │       ├── Badge.jsx            # Badge status verifikasi
│   │       ├── Marquee.jsx          # Ticker media berjalan
│   │       ├── ProgressBar.jsx      # Progress bar confidence
│   │       └── Skeleton.jsx         # Loading skeleton
│   ├── hooks/
│   │   ├── useLenis.js         # Inisialisasi smooth scroll + GSAP sync
│   │   ├── useReveal.js        # data-animate scroll reveal system
│   │   ├── usePageTransition.js # Fade-up page entry animation
│   │   └── useGroq.js          # API call + validation + abort
│   ├── lib/
│   │   ├── gsap.js             # GSAP setup + ScrollTrigger register
│   │   ├── lenis.js            # Lenis singleton + config
│   │   └── groq.js             # Groq SDK + prompt builder + sanitizer
│   ├── pages/
│   │   ├── Home.jsx            # Halaman beranda
│   │   └── Result.jsx          # Halaman hasil verifikasi
│   ├── store/
│   │   └── useStore.js         # Zustand store + persist
│   ├── utils/
│   │   ├── parseResult.js      # Parser respons AI → node/edge graph
│   │   └── scoreColor.js       # Mapping status → warna & label
│   ├── App.jsx                 # Root component + Lenis init
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles, design tokens, keyframes
├── .env                        # ⚠️ API key (TIDAK di-commit)
├── .env.example                # Template env
├── .gitignore
├── vite.config.js              # Vite + code splitting config
├── tailwind.config.js
└── package.json
```

---

## 🚀 Cara Menjalankan

### 1. Clone & Install

```bash
git clone https://github.com/username/CekNarasi.id.git
cd CekNarasi.id
npm install
```

### 2. Konfigurasi Environment

```bash
cp .env.example .env
```

Edit `.env` dan masukkan API key Anda:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
```

> Dapatkan API key gratis di [console.groq.com](https://console.groq.com)

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173)

### 4. Build untuk Production

```bash
npm run build
```

Output tersimpan di folder `dist/`. Deploy ke platform apapun (Vercel, Netlify, dll.).

---

## 🌐 Media Sumber yang Didukung

Sistem AI akan mencocokkan klaim dengan 10 sumber media terpercaya Indonesia:

| No. | Media | Domain |
|---|---|---|
| 1 | **Kompas** | kompas.com |
| 2 | **Detik** | detik.com |
| 3 | **Tempo** | tempo.co |
| 4 | **CNN Indonesia** | cnnindonesia.com |
| 5 | **Antara** | antaranews.com |
| 6 | **Tribunnews** | tribunnews.com |
| 7 | **Liputan6** | liputan6.com |
| 8 | **Republika** | republika.co.id |
| 9 | **JPNN** | jpnn.com |
| 10 | **Katadata** | katadata.co.id |

---

## 📊 Skala Confidence Score

| Rentang | Status | Makna |
|---|---|---|
| **80 – 100%** | ✅ Valid | Klaim dikonfirmasi oleh mayoritas sumber |
| **60 – 79%** | 🟡 Sebagian | Beberapa aspek terkonfirmasi, ada ketidaksesuaian |
| **40 – 59%** | 🟠 Diragukan | Kurang bukti atau konteks tidak lengkap |
| **0 – 39%** | 🔴 Hoaks | Klaim dibantah atau tidak ditemukan di sumber terpercaya |

---

## 🔒 Keamanan

- **`.env` di-gitignore** — API key tidak pernah masuk ke repository
- **Sanitasi input** — Control characters dihapus, panjang dibatasi 500 karakter
- **Validasi output AI** — Semua string di-strip dari `<>`, status dienum-kan, URL divalidasi
- **URL whitelist** — Hanya `http://` dan `https://` yang diizinkan sebagai link
- **`rel="noopener noreferrer"`** pada semua link eksternal
- **Tidak ada `eval()`, `dangerouslySetInnerHTML`, atau `innerHTML` user content**

---

## ⚡ Performa Build Produksi

```
✓ Built in 5.97s — Vite 8 + Rolldown

react-vendor       178 KB  (56 KB gzipped)
graph-vendor       155 KB  (50 KB gzipped)
animation-vendor   142 KB  (54 KB gzipped)
ai-vendor           30 KB  (10 KB gzipped)
app (index)         79 KB  (26 KB gzipped)
Result (lazy)       24 KB   (7 KB gzipped)

Total gzipped: ~203 KB
```

---

## 👨‍💻 Developer

<div align="center">

```
██████╗ ███████╗██╗   ██╗    ███╗   ███╗██╗   ██╗██╗  ██╗
██╔══██╗██╔════╝██║   ██║    ████╗ ████║██║   ██║██║  ██║
██║  ██║█████╗  ██║   ██║    ██╔████╔██║██║   ██║███████║
██║  ██║██╔══╝  ╚██╗ ██╔╝    ██║╚██╔╝██║██║   ██║██╔══██║
██████╔╝███████╗ ╚████╔╝     ██║ ╚═╝ ██║╚██████╔╝██║  ██║
╚═════╝ ╚══════╝  ╚═══╝      ╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═╝

  ███████╗██╗   ██╗ █████╗ ██╗  ██╗██████╗ ██╗██████╗
  ██╔════╝╚██╗ ██╔╝██╔══██╗██║  ██║██╔══██╗██║██╔══██╗
  ███████╗ ╚████╔╝ ███████║███████║██████╔╝██║██████╔╝
  ╚════██║  ╚██╔╝  ██╔══██║██╔══██║██╔══██╗██║██╔══██╗
  ███████║   ██║   ██║  ██║██║  ██║██║  ██║██║██║  ██║
  ╚══════╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝

           ██╗  ██╗ █████╗ ███╗   ███╗██████╗  █████╗ ███╗   ██╗██╗
           ██║  ██║██╔══██╗████╗ ████║██╔══██╗██╔══██╗████╗  ██║██║
           ███████║███████║██╔████╔██║██║  ██║███████║██╔██╗ ██║██║
           ██╔══██║██╔══██║██║╚██╔╝██║██║  ██║██╔══██║██║╚██╗██║██║
           ██║  ██║██║  ██║██║ ╚═╝ ██║██████╔╝██║  ██║██║ ╚████║██║
           ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝
```

**Muh Syahrir Hamdani**

*Full-Stack Developer · UI/UX Engineer · AI Integrator*

</div>

---

<div align="center">

**CekNarasi.id** — *Karena Narasi yang Salah Bisa Menjadi Masalah yang Nyata.*

Made with ❤️ in Indonesia 🇮🇩

</div>
