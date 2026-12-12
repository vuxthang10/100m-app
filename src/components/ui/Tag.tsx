import React from 'react';

type TagTone = 'surface' | 'primary' | 'secondary' | 'muted';

interface TagProps {
  tone?: TagTone;
  className?: string;
  children: React.ReactNode;
}

const TONE_CLASSES: Record<TagTone, string> = {
  surface:
    'bg-surface-container-lowest border border-outline-variant text-on-surface',
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
  muted: 'bg-surface-container text-on-surface',
};

export function Tag({ tone = 'surface', className = '', children }: TagProps) {
  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
