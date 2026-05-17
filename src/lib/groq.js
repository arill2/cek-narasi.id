import Groq from 'groq-sdk';

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

// Inisialisasi SDK jika ada API key di frontend (sangat membantu saat dev/demo agar tidak harus run server proxy)
const groq = apiKey && apiKey !== 'your_groq_api_key_here'
  ? new Groq({ apiKey, dangerouslyAllowBrowser: true })
  : null;

export async function queryGroq(messages) {
  // 1. Jika ada API key langsung di frontend, panggil langsung ke Groq (CORS aman via SDK)
  if (groq) {
    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.3,
        max_tokens: 2000,
        response_format: { type: 'json_object' },
      });
      return completion.choices[0]?.message?.content || '';
    } catch (sdkErr) {
      console.warn('SDK Direct Call failed, falling back to proxy:', sdkErr);
    }
  }

  // 2. Jika tidak ada key langsung atau gagal, gunakan backend proxy /api/groq
  const res = await fetch('/api/groq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      temperature: 0.3,
      max_tokens: 2048,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error?.message || `Groq API error: ${res.status}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

export const buildFactCheckPrompt = (claim) => {
  // Sanitize: strip control chars and limit length to prevent prompt injection
  const sanitized = claim
    .replace(/[\x00-\x1F\x7F]/g, '') // eslint-disable-line no-control-regex
    .trim()
    .slice(0, 500); // max 500 chars

  return `
Kamu adalah sistem fact-checking profesional untuk media Indonesia.
Tugasmu adalah menganalisis klaim berikut dan mencari konfirmasi dari sumber-sumber media terpercaya.

KLAIM YANG DICEK:
"${sanitized}"

INSTRUKSI:
1. Identifikasi klaim utama yang perlu diverifikasi
2. Cari apakah klaim ini pernah diberitakan oleh media berikut: Kompas, Detik, Tempo, CNN Indonesia, Antara, Tribunnews, Liputan6, Republika, JPNN, Katadata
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
      "url": "string — URL artikel (jika ada, gunakan # jika tidak tersedia)",
      "headline": "string — judul artikel terkait",
      "status": "dikonfirmasi" | "sebagian" | "tidak_relevan" | "dibantah",
      "relevanceNote": "string — penjelasan singkat kenapa relevan atau tidak"
    }
  ]
}
`;
};

/** Mock data untuk demo tanpa API key */
export const getMockResult = (claim) => ({
  claim,
  status: 'sebagian',
  confidence: 72,
  conclusion:
    'Berdasarkan analisis dari berbagai sumber media terpercaya Indonesia, klaim ini sebagian dapat dikonfirmasi. Beberapa media melaporkan kejadian serupa namun terdapat perbedaan pada detail tertentu. Disarankan untuk merujuk ke sumber-sumber resmi untuk informasi lebih lengkap.',
  sources: [
    {
      name: 'Kompas',
      url: 'https://kompas.com',
      headline: 'Berita terkait ditemukan di Kompas dengan konteks serupa',
      status: 'dikonfirmasi',
      relevanceNote: 'Artikel ini mengonfirmasi bagian utama dari klaim yang diajukan.',
    },
    {
      name: 'Tempo',
      url: 'https://tempo.co',
      headline: 'Laporan investigasi Tempo mengenai topik terkait',
      status: 'sebagian',
      relevanceNote: 'Tempo mengonfirmasi sebagian fakta namun menemukan perbedaan pada beberapa detail.',
    },
    {
      name: 'Detik',
      url: 'https://detik.com',
      headline: 'Detik melaporkan peristiwa dengan sudut pandang berbeda',
      status: 'sebagian',
      relevanceNote: 'Laporan Detik menunjukkan konteks yang sedikit berbeda dari klaim awal.',
    },
    {
      name: 'CNN Indonesia',
      url: 'https://cnnindonesia.com',
      headline: 'CNN Indonesia tidak menemukan artikel relevan',
      status: 'tidak_relevan',
      relevanceNote: 'Tidak ada berita serupa ditemukan dalam database CNN Indonesia.',
    },
    {
      name: 'Antara',
      url: 'https://antaranews.com',
      headline: 'Antara News membantah sebagian klaim berdasarkan data resmi',
      status: 'dibantah',
      relevanceNote: 'Data resmi yang dikutip Antara bertentangan dengan klaim yang diajukan.',
    },
    {
      name: 'Tribunnews',
      url: 'https://tribunnews.com',
      headline: 'Tribunnews mengonfirmasi kejadian dengan detail tambahan',
      status: 'dikonfirmasi',
      relevanceNote: 'Laporan Tribunnews mendukung klaim utama dengan informasi tambahan.',
    },
  ],
});
