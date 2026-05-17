import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from '@/lib/gsap';
import useStore from '@/store/useStore';
import { useGroq } from '@/hooks/useGroq';
import MagneticElement from '@/components/ui/MagneticElement';

const EXAMPLES = [
  'Pemerintah akan menghapus subsidi listrik',
  'Vaksin menyebabkan efek samping berbahaya',
  'Indonesia keluar dari PBB',
];

export default function SearchBar() {
  const [value,    setValue]    = useState('');
  const [focused,  setFocused]  = useState(false);
  const barRef                  = useRef(null);
  const inputRef                = useRef(null);
  const navigate                = useNavigate();
  const { setClaim, setResult } = useStore();
  const { loading, isDemo }     = useGroq();

  // Entrance animation
  useEffect(() => {
    if (!barRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(barRef.current, {
        x: -20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.8,
      });
    }, barRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e?.preventDefault();
    const query = value.trim();
    if (!query || loading) return;

    setResult(null); // Clear previous result
    setClaim(query);
    navigate('/result');
  };

  const handleExample = (example) => {
    setValue(example);
    inputRef.current?.focus();
  };

  return (
    <div ref={barRef} className="search-bar w-full">
      <form onSubmit={handleSubmit} className="relative group">
        {/* Brutalist container */}
        <div className={[
          'flex items-center gap-2 sm:gap-3 bg-gray-900 border px-3 sm:px-4 py-2 sm:py-3 relative z-10',
          'transition-colors duration-300',
          focused
            ? 'border-teal-400'
            : 'border-white/20 hover:border-white/40',
        ].join(' ')}>
          
          {/* Scanning line animation when loading */}
          {loading && (
            <div className="absolute top-0 left-0 w-full h-0.5 bg-teal-400 blur-[1px] animate-[fadeUp_1s_linear_infinite]" />
          )}

          {/* Search icon */}
          <div className="flex-shrink-0 text-teal-400 opacity-60">
            <svg width="16" height="16" className="sm:w-[18px] sm:h-[18px]" fill="none" viewBox="0 0 24 24">
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
              <path d="M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7z" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
            </svg>
          </div>

          <input
            ref={inputRef}
            id="search-input"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Ketik narasi atau klaim yang ingin dicek..."
            className="flex-1 bg-transparent text-white text-sm sm:text-base placeholder-gray-600 outline-none font-sans min-w-0"
            disabled={loading}
            autoComplete="off"
          />

          {value && !loading && (
            <button
              type="button"
              onClick={() => setValue('')}
              className="flex-shrink-0 text-gray-500 hover:text-white transition-colors"
              aria-label="Hapus input"
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
              </svg>
            </button>
          )}

          {/* Magnetic Brutalist Button */}
          <MagneticElement>
            <button
              type="submit"
              disabled={!value.trim() || loading}
              className={[
                'flex-shrink-0 flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest',
                'transition-all duration-200 active:scale-95',
                value.trim() && !loading
                  ? 'bg-teal-400 text-gray-900 hover:bg-white'
                  : 'bg-white/10 text-gray-500 cursor-not-allowed',
              ].join(' ')}
            >
              {loading ? 'Analyzing...' : 'Cek'}
            </button>
          </MagneticElement>
        </div>
        
        {/* Brutalist Shadow */}
        <div className="absolute top-2 left-2 w-full h-full bg-teal-400/20 -z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
      </form>

      {/* Demo mode notice */}
      {isDemo && (
        <div className="mt-6 flex items-start gap-2">
          <div className="w-1.5 h-1.5 mt-1.5 bg-amber-400 flex-shrink-0" />
          <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">
            Demo Mode Active <br/>
            <span className="text-gray-600 text-[10px]">Add VITE_GROQ_API_KEY for real analysis</span>
          </p>
        </div>
      )}

      {/* Example queries */}
      <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 justify-start">
        {EXAMPLES.map((ex, i) => (
          <button
            key={i}
            onClick={() => handleExample(ex)}
            className="text-[10px] sm:text-[11px] font-medium text-gray-500 hover:text-gray-900 bg-white/5 hover:bg-teal-400 border border-white/10 px-2 sm:px-3 py-1.5 transition-all duration-200 uppercase tracking-wider truncate max-w-[160px] sm:max-w-none"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
