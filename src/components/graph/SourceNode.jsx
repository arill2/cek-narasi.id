import React from 'react';
import { Handle, Position } from 'reactflow';
import { statusConfig, sourceNodeClass } from '@/utils/scoreColor';

const MEDIA_INITIALS = {
  'Kompas':       'KP',
  'Detik':        'DT',
  'Tempo':        'TM',
  'CNN Indonesia':'CN',
  'Antara':       'AN',
  'Tribunnews':   'TR',
  'Liputan6':     'L6',
  'Republika':    'RP',
  'JPNN':         'JP',
  'Katadata':     'KD',
};

const SourceNode = React.memo(function SourceNode({ data }) {
  const config   = statusConfig(data.status);
  const initials = MEDIA_INITIALS[data.name] || data.name?.slice(0, 2).toUpperCase() || '??';

  const handleClick = () => {
    // Tell the parent (GraphCanvas) to show the detail modal for this node
    if (typeof data.onNodeClick === 'function') {
      data.onNodeClick(data);
    }
  };

  return (
    <div
      className={['source-node bg-gray-900 border cursor-pointer hover:-translate-y-1 transition-transform', sourceNodeClass(data.status), 'graph-source-node'].join(' ')}
      onClick={handleClick}
      title={`Klik untuk detail: ${data.name}`}
      style={{ borderRadius: '0', padding: '12px', width: '220px', borderColor: config.dot, borderWidth: '2px' }}
    >
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />

      <div className="flex items-center gap-3 mb-2 pb-2 border-b border-white/10">
        <div
          className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center flex-shrink-0 font-serif italic text-white"
          style={{ backgroundColor: config.dot, fontSize: '13px' }}
        >
          {initials}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-white text-sm md:text-base font-bold truncate tracking-tight">{data.name}</span>
          <span className="text-[10px] md:text-xs uppercase tracking-wider font-bold mt-0.5" style={{ color: config.dot }}>
            {config.label}
          </span>
        </div>

        {/* Tap hint icon */}
        <div className="ml-auto flex-shrink-0 opacity-40 hidden sm:block">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path d="M15 3h6v6M10 14L21 3M21 14v6a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {data.relevanceNote && (
        <p className="text-gray-300 text-xs md:text-sm leading-relaxed mt-2 line-clamp-3 font-serif">
          {data.relevanceNote}
        </p>
      )}
    </div>
  );
});

export default SourceNode;
