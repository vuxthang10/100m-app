import React from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-[6px] bg-[var(--surface-tint)] border border-[var(--rule)]/50 ${className}`}
    />
  );
}
