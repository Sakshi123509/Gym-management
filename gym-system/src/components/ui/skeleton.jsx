
import React from 'react';

export const SkeletonCard = ({ className = 'h-32' }) => (
  <div className={`animate-pulse rounded-2xl bg-slate-800/60 border border-white/5 ${className}`} />
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div
        key={i}
        className="h-14 w-full animate-pulse rounded-xl bg-slate-800/50 border border-white/5"
      />
    ))}
  </div>
);