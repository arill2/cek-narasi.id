import GraphCanvas from '@/components/graph/GraphCanvas';

export default function ResultLayout({ result, loading, sidebar }) {
  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-visible md:overflow-hidden">
      {/* Graph area — takes at least half the screen on mobile */}
      <div className="relative bg-gray-900 h-[50vh] md:h-auto md:flex-1">
        <GraphCanvas result={result} loading={loading} />
      </div>

      {/* Sidebar — stacks below graph on mobile, side on desktop */}
      <div
        data-lenis-prevent
        className="w-full md:w-80 xl:w-96 flex-shrink-0 border-t md:border-t-0 md:border-l border-white/6 bg-gray-900/95 md:overflow-y-auto"
        style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.1) transparent' }}
      >
        {sidebar}
      </div>
    </div>
  );
}
