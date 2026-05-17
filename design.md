# CekNarasi.id — Design & Engineering Guide

> Dokumen ini adalah sumber kebenaran tunggal untuk desain, UX, animasi, dan aturan kode CekNarasi.id.
> Setiap AI atau developer yang menulis kode untuk project ini WAJIB membaca dan mengikuti seluruh isi dokumen ini sebelum menulis satu baris kode pun.

---

## PERINGATAN UNTUK AI CODE GENERATOR

```
╔══════════════════════════════════════════════════════════════════╗
║              BACA INI SEBELUM MENULIS KODE APAPUN               ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  Project ini WAJIB bebas dari:                                  ║
║    - Memory leak (event listener tidak di-cleanup)              ║
║    - GPU leak (animasi GSAP tidak di-kill, canvas tidak dibuang)║
║    - Animation frame leak (requestAnimationFrame tanpa cancel)  ║
║    - Lenis scroll instance yang tidak di-destroy                ║
║    - React state update pada unmounted component                ║
║    - Infinite re-render karena dependency array yang salah      ║
║                                                                  ║
║  SETIAP komponen yang menggunakan GSAP, Lenis, D3, atau         ║
║  addEventListener WAJIB memiliki cleanup function di            ║
║  useEffect return atau onBeforeUnmount.                         ║
║                                                                  ║
║  DILARANG:                                                       ║
║    - Menulis kode tanpa cleanup                                  ║
║    - Menggunakan gsap.to() tanpa menyimpan tween ke variabel    ║
║    - Membuat Lenis instance lebih dari satu                      ║
║    - Menggunakan inline style animasi tanpa GSAP context        ║
║    - Memanggil setState setelah component unmount               ║
║                                                                  ║
║  SEBELUM submit kode, lakukan mental cross-check:               ║
║    □ Apakah semua event listener sudah di-removeEventListener?  ║
║    □ Apakah semua GSAP tween/timeline sudah di-kill()?         ║
║    □ Apakah Lenis sudah di-destroy() saat unmount?             ║
║    □ Apakah semua async call di-abort saat unmount?            ║
║    □ Apakah tidak ada setTimeout/setInterval tanpa clearTimeout?║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
```

---

## 1. Filosofi Desain

CekNarasi.id bukan sekadar tools — ini adalah pengalaman. Pengguna harus merasa bahwa mereka sedang menggunakan sesuatu yang **canggih, terpercaya, dan elegan** sekaligus.

**Tiga pilar UX:**
1. **Clarity** — setiap elemen UI punya tujuan yang jelas. Tidak ada dekorasi tanpa fungsi.
2. **Trust** — desain harus memancarkan kredibilitas. Warna, tipografi, dan spacing harus rapi dan profesional.
3. **Delight** — animasi dan micro-interaction membuat pengalaman terasa hidup tanpa terasa berlebihan.

---

## 2. Design System

### 2.1 Warna Utama (Brand Colors)

```css
/* Primary — Teal (warna utama brand) */
--color-teal-50:  #E1F5EE;
--color-teal-100: #9FE1CB;
--color-teal-200: #5DCAA5;
--color-teal-400: #1D9E75;  /* Primary brand color */
--color-teal-600: #0F6E56;
--color-teal-800: #085041;
--color-teal-900: #04342C;

/* Neutral — untuk teks, background, border */
--color-gray-50:  #F9FAFB;
--color-gray-100: #F1EFE8;
--color-gray-200: #D3D1C7;
--color-gray-400: #888780;
--color-gray-600: #5F5E5A;
--color-gray-800: #2C2C2A;
--color-gray-900: #1A1A18;

/* Status colors */
--color-valid:    #1D9E75;  /* hijau teal — dikonfirmasi */
--color-partial:  #BA7517;  /* amber — sebagian */
--color-neutral:  #888780;  /* abu — tidak relevan */
--color-false:    #E24B4A;  /* merah — dibantah/hoaks */
```

### 2.2 Tipografi

```css
/* Font stack */
font-family: 'Inter', 'Plus Jakarta Sans', system-ui, sans-serif;

/* Scale */
--text-xs:   11px;
--text-sm:   13px;
--text-base: 15px;
--text-md:   17px;
--text-lg:   20px;
--text-xl:   28px;
--text-2xl:  36px;
--text-hero: 56px;  /* Homepage hero headline */

/* Weight — hanya dua: regular dan medium */
--font-regular: 400;
--font-medium:  500;
/* JANGAN gunakan 600, 700, atau 800 — terlalu berat */
```

### 2.3 Spacing & Radius

```css
/* Spacing (8px base grid) */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-6: 24px;
--space-8: 32px;
--space-12: 48px;
--space-16: 64px;
--space-24: 96px;

/* Border radius */
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 14px;
--radius-xl: 20px;
--radius-full: 9999px;  /* untuk pill/badge */
```

### 2.4 Tailwind Config

```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50:  '#E1F5EE',
          100: '#9FE1CB',
          200: '#5DCAA5',
          400: '#1D9E75',
          600: '#0F6E56',
          800: '#085041',
          900: '#04342C',
        },
        brand: '#1D9E75',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['56px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
};
```

---

## 3. Struktur Halaman & Komponen

### 3.1 Homepage

```
<HomePage>
  <Navbar />                    → logo + nav links, sticky, blur backdrop
  <HeroSection>                 → full-viewport height, centered
    <HeroHeadline />            → tagline besar, animasi stagger per kata
    <HeroSubtitle />            → teks pendukung, fade in setelah headline
    <SearchBar />               → input besar, tombol "Cek Sekarang"
    <HeroStats />               → 3 angka statistik (total cek, % valid, sumber)
  </HeroSection>
  <RecentChecksSection />       → grid card berita yang baru dicek
  <HowItWorksSection />         → 3 step: input → AI analisis → hasil visual
  <Footer />
</HomePage>
```

### 3.2 Result Page

```
<ResultPage>
  <Navbar />
  <ResultHeader>               → judul yang dicek + badge status keseluruhan
  <ResultLayout>               → split view: graph (kiri/tengah) + sidebar (kanan)
    <GraphCanvas>              → D3 / React Flow network graph
      <CenterNode />           → judul berita — node utama
      <SourceNode />           → tiap sumber — node cabang
      <EdgeConnector />        → garis koneksi berwarna per status
    </GraphCanvas>
    <ResultSidebar>
      <ConfidenceScore />      → angka besar + progress bar
      <AIConclusion />         → teks kesimpulan AI
      <SourceList />           → list sumber dengan badge status + link
    </ResultSidebar>
  </ResultLayout>
</ResultPage>
```

---

## 4. Animasi — GSAP

### 4.1 Prinsip Animasi

- **Purposeful** — animasi hanya digunakan saat ada sesuatu yang perlu disampaikan (kemunculan, transisi state, perhatian pengguna)
- **Fast** — durasi max 0.7s untuk transisi utama, 0.3s untuk micro-interaction
- **Eased** — selalu gunakan easing, jangan pernah `ease: "none"` untuk animasi UI
- **Cleaned up** — setiap tween WAJIB di-kill() saat component unmount

### 4.2 Setup GSAP yang Benar

```jsx
// src/lib/gsap.js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
```

```jsx
// Contoh penggunaan BENAR di komponen React
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

function HeroHeadline() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll('.word'), {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, ref);

    // WAJIB: cleanup saat unmount
    return () => ctx.revert();
  }, []);

  return <h1 ref={ref}>...</h1>;
}
```

### 4.3 Animasi per Komponen

#### Homepage — Hero section
```js
// Stagger per kata di headline
gsap.from('.hero-word', {
  y: 60,
  opacity: 0,
  stagger: 0.07,
  duration: 0.8,
  ease: 'power4.out',
  delay: 0.2,
});

// Subtitle fade in
gsap.from('.hero-subtitle', {
  y: 20,
  opacity: 0,
  duration: 0.6,
  ease: 'power3.out',
  delay: 0.7,
});

// Search bar scale up
gsap.from('.search-bar', {
  scale: 0.96,
  opacity: 0,
  duration: 0.5,
  ease: 'back.out(1.4)',
  delay: 1.0,
});
```

#### Homepage — Recent Checks cards
```js
// ScrollTrigger stagger untuk cards
gsap.from('.recent-card', {
  scrollTrigger: {
    trigger: '.recent-section',
    start: 'top 80%',
  },
  y: 40,
  opacity: 0,
  stagger: 0.12,
  duration: 0.6,
  ease: 'power3.out',
});
```

#### Result Page — Graph node masuk
```js
// Node center muncul dulu
gsap.from('.graph-center-node', {
  scale: 0,
  opacity: 0,
  duration: 0.5,
  ease: 'back.out(2)',
  delay: 0.3,
});

// Source nodes muncul stagger dari center
gsap.from('.graph-source-node', {
  scale: 0,
  opacity: 0,
  stagger: 0.1,
  duration: 0.4,
  ease: 'back.out(1.7)',
  delay: 0.7,
});

// Edge lines draw in
gsap.from('.graph-edge', {
  strokeDashoffset: '100%',
  opacity: 0,
  stagger: 0.08,
  duration: 0.5,
  ease: 'power2.out',
  delay: 1.0,
});
```

#### Result Page — Sidebar cards
```js
// Confidence score count up
gsap.from({ val: 0 }, {
  val: confidenceScore,
  duration: 1.2,
  ease: 'power2.out',
  delay: 0.5,
  onUpdate: function () {
    document.querySelector('.confidence-number').textContent =
      Math.round(this.targets()[0].val) + '%';
  },
});

// Sidebar sections stagger
gsap.from('.sidebar-section', {
  x: 30,
  opacity: 0,
  stagger: 0.15,
  duration: 0.5,
  ease: 'power3.out',
  delay: 0.8,
});
```

#### Page Transition
```js
// Exit animation sebelum navigate
const pageExit = (onComplete) => {
  gsap.to('.page-wrapper', {
    opacity: 0,
    y: -20,
    duration: 0.35,
    ease: 'power2.in',
    onComplete,
  });
};

// Enter animation setelah navigate
const pageEnter = () => {
  gsap.from('.page-wrapper', {
    opacity: 0,
    y: 30,
    duration: 0.5,
    ease: 'power3.out',
  });
};
```

### 4.4 Aturan GSAP — WAJIB DIIKUTI

```
✅ WAJIB:
  - Gunakan gsap.context() untuk semua animasi di React
  - Return ctx.revert() di cleanup useEffect
  - Simpan ScrollTrigger instance jika dibuat manual
  - Kill semua tween saat component unmount: tween.kill()
  - Gunakan gsap.killTweensOf(element) saat element hilang

❌ DILARANG:
  - gsap.to() tanpa menyimpan ke variabel jika perlu di-kill manual
  - ScrollTrigger tanpa .kill() di cleanup
  - Animasi pada element yang sudah tidak ada di DOM
  - Menggunakan will-change: transform secara berlebihan (GPU leak)
  - Menggunakan force3D: true tanpa alasan yang jelas
```

---

## 5. Smooth Scroll — Lenis

### 5.1 Setup Lenis (Singleton Pattern)

```js
// src/lib/lenis.js
import Lenis from '@studio-freight/lenis';

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

export function initLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
  }

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  });

  return lenisInstance;
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
```

```jsx
// src/hooks/useLenis.js
import { useEffect } from 'react';
import { initLenis, destroyLenis, getLenis } from '@/lib/lenis';
import { gsap } from '@/lib/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useLenis() {
  useEffect(() => {
    const lenis = initLenis();

    // Integrasikan Lenis dengan GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    const ticker = gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // WAJIB: cleanup saat unmount
    return () => {
      gsap.ticker.remove(ticker);
      destroyLenis();
    };
  }, []);

  return getLenis;
}
```

```jsx
// src/App.jsx — inisialisasi Lenis sekali di root
import { useLenis } from '@/hooks/useLenis';

function App() {
  useLenis(); // Cukup sekali di root

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}
```

### 5.2 Aturan Lenis — WAJIB DIIKUTI

```
✅ WAJIB:
  - Inisialisasi Lenis hanya SEKALI di root App
  - Destroy Lenis saat App unmount
  - Gunakan singleton pattern — jangan buat instance baru di child component
  - Stop Lenis (lenis.stop()) saat modal/overlay terbuka
  - Resume Lenis (lenis.start()) saat modal ditutup

❌ DILARANG:
  - Membuat new Lenis() di dalam component selain di initLenis()
  - Lupa destroy saat cleanup
  - Menggunakan Lenis bersamaan dengan overflow: scroll pada elemen yang sama
  - Membuat lebih dari satu instance Lenis aktif bersamaan
```

---

## 6. Groq AI Integration

### 6.1 Setup Groq Client

```js
// src/lib/groq.js
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true, // Hanya untuk development/demo
});

export default groq;
```

> **Catatan keamanan:** Untuk production, pindahkan Groq API call ke backend (Express/Hono/Edge Function) agar API key tidak terekspos di browser.

### 6.2 Prompt Engineering

```js
// src/lib/groq.js
export const buildFactCheckPrompt = (claim) => `
Kamu adalah sistem fact-checking profesional untuk media Indonesia.
Tugasmu adalah menganalisis klaim berikut dan mencari konfirmasi dari sumber-sumber media terpercaya.

KLAIM YANG DICEK:
"${claim}"

INSTRUKSI:
1. Identifikasi klaim utama yang perlu diverifikasi
2. Cari apakah klaim ini pernah diberitakan oleh media berikut: Kompas, Detik, Tempo, CNN Indonesia, Antara, Tribunnews, Liputan6, Republika
3. Untuk setiap sumber, tentukan statusnya: "dikonfirmasi", "sebagian", "tidak_relevan", atau "dibantah"
4. Hitung confidence score (0-100) berdasarkan jumlah dan kualitas konfirmasi
5. Tulis kesimpulan naratif dalam Bahasa Indonesia yang jelas dan netral

KEMBALIKAN RESPONSE DALAM FORMAT JSON BERIKUT (TIDAK ADA TEKS LAIN):
{
  "claim": "string — klaim yang dianalisis",
  "status": "valid" | "sebagian" | "diragukan" | "hoaks",
  "confidence": number (0-100),
  "conclusion": "string — kesimpulan naratif 2-4 kalimat",
  "sources": [
    {
      "name": "string — nama media",
      "url": "string — URL artikel (jika ada)",
      "headline": "string — judul artikel terkait",
      "status": "dikonfirmasi" | "sebagian" | "tidak_relevan" | "dibantah",
      "relevanceNote": "string — penjelasan singkat kenapa relevan atau tidak"
    }
  ]
}
`;
```

```js
// src/hooks/useGroq.js
import { useState, useCallback, useRef } from 'react';
import groq from '@/lib/groq';
import { buildFactCheckPrompt } from '@/lib/groq';

export function useGroq() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const checkFact = useCallback(async (claim) => {
    // Batalkan request sebelumnya jika ada
    if (abortRef.current) {
      abortRef.current.abort();
    }
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);

    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: buildFactCheckPrompt(claim),
          },
        ],
        temperature: 0.3,
        max_tokens: 2000,
        response_format: { type: 'json_object' },
      });

      const raw = completion.choices[0]?.message?.content;
      const parsed = JSON.parse(raw);
      return parsed;

    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Terjadi kesalahan saat menganalisis');
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Cleanup saat unmount
  const cancel = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
  }, []);

  return { checkFact, loading, error, cancel };
}
```

---

## 7. Graph Visualization

### 7.1 Pilihan Library

Gunakan **React Flow** untuk graph interaktif karena:
- Performa lebih baik dari D3 murni untuk React
- Built-in support untuk custom nodes
- Lebih mudah diintegrasikan dengan state React

```bash
npm install reactflow
```

### 7.2 Node Types

```jsx
// Node center (klaim utama)
const CenterNode = ({ data }) => (
  <div className="center-node bg-teal-800 border-2 border-teal-200 rounded-xl px-6 py-4 text-center max-w-[200px]">
    <p className="text-teal-100 text-sm font-medium leading-snug">{data.label}</p>
    <span className={`badge mt-2 ${statusBadgeClass(data.status)}`}>{data.statusLabel}</span>
  </div>
);

// Node sumber berita
const SourceNode = ({ data }) => (
  <div className={`source-node border rounded-lg px-4 py-3 w-[150px] ${nodeColorClass(data.status)}`}>
    <div className="flex items-center gap-2 mb-1">
      <div className="favicon w-5 h-5 rounded text-xs font-medium flex items-center justify-center" />
      <span className="text-xs font-medium">{data.name}</span>
    </div>
    <span className={`text-xs ${statusTextClass(data.status)}`}>{data.statusLabel}</span>
  </div>
);
```

### 7.3 Edge Styling

```js
const edgeStyleByStatus = {
  dikonfirmasi:   { stroke: '#1D9E75', strokeWidth: 2, strokeDasharray: 'none' },
  sebagian:       { stroke: '#BA7517', strokeWidth: 1.5, strokeDasharray: '5 3' },
  tidak_relevan:  { stroke: '#888780', strokeWidth: 1, strokeDasharray: '3 4' },
  dibantah:       { stroke: '#E24B4A', strokeWidth: 2, strokeDasharray: 'none' },
};
```

---

## 8. Optimisasi & Performance

### 8.1 React Optimization Rules

```
✅ WAJIB:
  - Gunakan React.memo() untuk komponen yang menerima props statis
  - Gunakan useMemo() untuk kalkulasi berat (parsing graph data)
  - Gunakan useCallback() untuk fungsi yang diteruskan ke child component
  - Gunakan lazy loading untuk Result page: const Result = React.lazy(() => import('./pages/Result'))
  - Gunakan Suspense dengan fallback loading skeleton
  - Pisahkan state lokal (UI state) dari state global (Zustand)

❌ DILARANG:
  - Menyimpan hasil fetch langsung ke useState tanpa cleanup
  - Menggunakan useEffect dengan dependency array yang tidak lengkap
  - Membuat objek/array baru di dalam render tanpa useMemo
  - Menggunakan index sebagai key pada list yang bisa berubah urutan
```

### 8.2 Vite Optimization

```js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['gsap', '@studio-freight/lenis'],
          'graph-vendor': ['reactflow'],
          'ai-vendor': ['groq-sdk'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});
```

### 8.3 GPU Leak Prevention

```
GSAP GPU safety rules:
  - Jangan gunakan will-change: transform secara permanen
  - Set will-change: auto setelah animasi selesai via onComplete
  - Jangan animasikan lebih dari 60 element sekaligus
  - Gunakan gsap.set() daripada CSS inline untuk initial states
  - Matikan force3D setelah animasi selesai:
      gsap.set(el, { force3D: false });

Canvas / WebGL rules:
  - Dispose geometry dan material Three.js saat unmount
  - Batalkan requestAnimationFrame saat unmount:
      const id = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(id);
```

---

## 9. Component Checklist

Setiap komponen baru yang dibuat HARUS memenuhi checklist ini sebelum di-commit:

```
□ Tidak ada event listener yang dibiarkan tanpa removeEventListener
□ Semua useEffect memiliki return cleanup function
□ Semua GSAP animation dalam gsap.context() dengan ctx.revert() di cleanup
□ Tidak ada new Lenis() di luar lib/lenis.js
□ Semua async fetch memiliki AbortController
□ Tidak ada setState yang dipanggil setelah unmount
□ Semua setTimeout/setInterval memiliki clearTimeout/clearInterval di cleanup
□ Props yang diterima sudah memiliki default value atau validasi
□ Tidak ada console.log yang tertinggal
□ Semua string user-facing dalam Bahasa Indonesia
```

---

## 10. Folder & File Naming Convention

```
Komponen React    : PascalCase    → HeroSection.jsx, SourceNode.jsx
Hooks             : camelCase     → useGroq.js, useLenis.js
Utilities         : camelCase     → parseResult.js, scoreColor.js
Pages             : PascalCase    → Home.jsx, Result.jsx
Lib files         : camelCase     → groq.js, gsap.js, lenis.js
CSS classes       : kebab-case    → center-node, source-card
Zustand store     : camelCase     → useStore.js
```

---

## 11. Referensi & Dependencies

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.23.0",
    "gsap": "^3.12.5",
    "@studio-freight/lenis": "^1.0.45",
    "reactflow": "^11.11.3",
    "groq-sdk": "^0.5.0",
    "zustand": "^4.5.2",
    "axios": "^1.7.2"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^3.4.4",
    "vite": "^5.3.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38"
  }
}
```

---

*Dokumen ini harus diupdate setiap kali ada keputusan desain atau arsitektur baru.*
*Last updated: sesuaikan dengan tanggal perubahan terakhir.*
