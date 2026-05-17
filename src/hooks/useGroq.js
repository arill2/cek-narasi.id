import { useState, useCallback, useRef, useEffect } from 'react';
import { queryGroq, buildFactCheckPrompt, getMockResult } from '@/lib/groq';

const HAS_API_KEY = Boolean(
  import.meta.env.VITE_GROQ_API_KEY &&
  import.meta.env.VITE_GROQ_API_KEY !== 'your_groq_api_key_here'
);

export function useGroq() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const abortRef              = useRef(null);
  const mountedRef            = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      // Abort any pending request on unmount
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, []);

  const checkFact = useCallback(async (claim) => {
    // Batalkan request sebelumnya jika ada
    if (abortRef.current) {
      abortRef.current.abort();
    }
    abortRef.current = new AbortController();

    if (!mountedRef.current) return null;
    setLoading(true);
    setError(null);

    try {
      // Gunakan mock data jika tidak ada API key
      if (!HAS_API_KEY) {
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi delay
        if (!mountedRef.current) return null;
        return getMockResult(claim);
      }

      const raw = await queryGroq([
        {
          role: 'user',
          content: buildFactCheckPrompt(claim),
        },
      ]);

      const parsed = JSON.parse(raw);

      // Validate and sanitize the AI response
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Format respons AI tidak valid.');
      }

      // Enforce expected types and sanitize strings to prevent XSS from AI output
      const sanitizeStr = (s) => typeof s === 'string' ? s.replace(/[<>]/g, '') : '';
      const validStatuses = ['valid', 'sebagian', 'diragukan', 'hoaks'];
      const validSourceStatuses = ['dikonfirmasi', 'sebagian', 'tidak_relevan', 'dibantah'];

      const safeResult = {
        claim: sanitizeStr(parsed.claim),
        status: validStatuses.includes(parsed.status) ? parsed.status : 'diragukan',
        confidence: Math.max(0, Math.min(100, Number(parsed.confidence) || 0)),
        conclusion: sanitizeStr(parsed.conclusion),
        sources: Array.isArray(parsed.sources)
          ? parsed.sources.slice(0, 10).map((s) => ({
              name: sanitizeStr(s.name),
              url: typeof s.url === 'string' ? s.url : '#',
              headline: sanitizeStr(s.headline),
              status: validSourceStatuses.includes(s.status) ? s.status : 'tidak_relevan',
              relevanceNote: sanitizeStr(s.relevanceNote),
            }))
          : [],
      };

      if (!mountedRef.current) return null;
      return safeResult;
    } catch (err) {
      if (err.name !== 'AbortError' && mountedRef.current) {
        setError(err.message || 'Terjadi kesalahan saat menganalisis. Coba lagi.');
      }
      return null;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const cancel = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
  }, []);

  return { checkFact, loading, error, cancel, isDemo: !HAS_API_KEY };
}
