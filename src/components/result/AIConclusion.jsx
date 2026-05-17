

export default function AIConclusion({ conclusion }) {
  return (
    <div className="rounded-none border border-white/10 bg-gray-900 p-6 relative">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-2 h-2 bg-teal-400 rounded-none animate-pulse-slow flex-shrink-0" />
        <p className="text-teal-400 text-[10px] font-mono tracking-widest uppercase">
          [ Kesimpulan AI ]
        </p>
      </div>

      <p className="text-gray-300 text-sm leading-relaxed font-serif italic">
        {conclusion || 'Menunggu hasil analisis...'}
      </p>

      <div className="mt-6 pt-4 border-t border-white/10">
        <p className="text-gray-600 text-[10px] font-mono leading-relaxed uppercase tracking-widest">
          // DISCLAIMER <br/>
          <span className="text-gray-700 normal-case tracking-normal font-sans mt-1 block">
            Hasil ini digenerasi oleh AI. Selalu verifikasi ulang ke sumber resmi.
          </span>
        </p>
      </div>
    </div>
  );
}
