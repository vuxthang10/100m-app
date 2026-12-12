import React from 'react';

type TagTone = 'primary' | 'secondary' | 'muted' | 'surface';

interface TagProps {
  tone?: TagTone;
  className?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<TagTone, string> = {
  primary:
    'bg-[var(--accent-soft)] text-[var(--accent-soft-ink)] border border-[var(--rule)]',
  secondary:
    'bg-[var(--blaze-soft)] text-[var(--blaze-soft-ink)] border border-transparent',
  muted:
    'bg-[var(--surface-tint)] text-[var(--ink-2)] border border-[var(--rule)]',
  surface:
    'bg-[var(--surface)] text-[var(--ink-2)] border border-[var(--rule)]',
};

export function Tag({ tone = 'surface', className = '', children }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-[6px] text-xs leading-tight font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
