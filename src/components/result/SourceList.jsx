import Badge from '@/components/ui/Badge';
import { statusConfig } from '@/utils/scoreColor';

function SourceItem({ source }) {
  const config = statusConfig(source.status);

  return (
    <div className="flex items-start gap-3 py-3 border-b border-white/4 last:border-0 group">
      {/* Status dot */}
      <div
        className="w-1 h-full min-h-[32px] rounded-full flex-shrink-0 mt-0.5"
        style={{ backgroundColor: config.dot, opacity: 0.6 }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="text-gray-200 text-xs font-medium">{source.name}</p>
          <Badge status={source.status} />
        </div>

        {source.headline && (
          <p className="text-gray-400 text-[11px] leading-snug mb-1 line-clamp-2">
            {source.headline}
          </p>
        )}

        {source.relevanceNote && (
          <p className="text-gray-300 text-[10px] leading-snug line-clamp-2">
            {source.relevanceNote}
          </p>
        )}

        {source.url && source.url !== '#' && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-teal-400/60 hover:text-teal-400 text-[10px] mt-1.5 transition-colors"
          >
            Buka artikel
            <svg width="8" height="8" fill="none" viewBox="0 0 10 10">
              <path d="M1 9L9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

export default function SourceList({ sources = [] }) {
  const counts = sources.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="rounded-xl border border-white/6 bg-gray-800/60 p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-400 text-xs font-medium tracking-widest uppercase">
          Sumber ({sources.length})
        </p>

        {/* Summary pills */}
        <div className="flex gap-1">
          {counts.dikonfirmasi && (
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400 border border-teal-400/20">
              {counts.dikonfirmasi} ✓
            </span>
          )}
          {counts.dibantah && (
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-400/10 text-red-400 border border-red-400/20">
              {counts.dibantah} ✗
            </span>
          )}
        </div>
      </div>

      {sources.length === 0 ? (
        <p className="text-gray-400 text-xs text-center py-4">Tidak ada sumber ditemukan</p>
      ) : (
        <div>
          {sources.map((source, i) => (
            <SourceItem key={i} source={source} />
          ))}
        </div>
      )}
    </div>
  );
}
