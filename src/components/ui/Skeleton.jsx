import React from 'react';

export const SkeletonLine = React.memo(function SkeletonLine({ className = '' }) {
  return (
    <div
      className={['h-3 bg-white/5 rounded-none animate-pulse', className].join(' ')}
    />
  );
});

export const SkeletonCard = React.memo(function SkeletonCard({ className = '' }) {
  return (
    <div className={['rounded-none border border-white/10 bg-gray-900 p-6 space-y-4 relative overflow-hidden', className].join(' ')}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-teal-400/20 blur-[1px] animate-scan" />
      <SkeletonLine className="w-1/4 h-2 mb-6" />
      <div className="flex gap-4 items-center mb-6">
        <div className="w-16 h-16 rounded-none border border-white/5 bg-white/5 flex-shrink-0 animate-pulse" />
        <div className="space-y-2 flex-1">
          <SkeletonLine className="w-3/4 h-6" />
          <SkeletonLine className="w-1/2 h-4" />
        </div>
      </div>
      <SkeletonLine className="w-full h-2" />
      <SkeletonLine className="w-5/6 h-2" />
      <SkeletonLine className="w-4/6 h-2" />
    </div>
  );
});

const Skeleton = React.memo(function Skeleton({ className = '', style }) {
  return (
    <div
      className={['bg-white/6 rounded animate-pulse', className].join(' ')}
      style={style}
    />
  );
});

export default Skeleton;
