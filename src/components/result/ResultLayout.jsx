import GraphCanvas from '@/components/graph/GraphCanvas';

export default function ResultLayout({ result, loading, sidebar }) {
  return (
    <>
      {/* ── MOBILE layout (< md): stacked vertically, page scrolls ── */}
      <div className="flex flex-col md:hidden">
        {/* Graph — fixed height so it's always visible */}
        <div className="relative bg-gray-900" style={{ height: '55vw', minHeight: '240px', maxHeight: '420px' }}>
          <GraphCanvas result={result} loading={loading} />
        </div>

        {/* Sidebar — full width, auto height, content all visible */}
        <div
          data-lenis-prevent
          className="w-full border-t border-white/6 bg-gray-900/95"
        >
          {sidebar}
        </div>
      </div>

      {/* ── DESKTOP layout (md+): side-by-side, locked to viewport ── */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        {/* Graph fills remaining space */}
        <div className="flex-1 relative bg-gray-900">
          <GraphCanvas result={result} loading={loading} />
        </div>

        {/* Sidebar fixed width, internal scroll */}
        <div
          data-lenis-prevent
          className="w-80 xl:w-96 flex-shrink-0 border-l border-white/6 bg-gray-900/95 overflow-y-auto"
          style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.1) transparent' }}
        >
          {sidebar}
        </div>
      </div>
    </>
  );
}
