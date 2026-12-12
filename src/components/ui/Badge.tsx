import React from 'react';

type BadgeVariant =
  | 'primary'
  | 'primary-container'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  mono?: boolean;
  className?: string;
  title?: string;
  children: React.ReactNode;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-[var(--accent)] text-[var(--accent-ink)] border border-transparent',
  'primary-container':
    'bg-[var(--accent-soft)] text-[var(--accent-soft-ink)] border border-[var(--rule)]',
  secondary:
    'bg-[var(--blaze-soft)] text-[var(--blaze-soft-ink)] border border-transparent',
  success: 'bg-[var(--ok-bg)] text-[var(--ok-ink)] border border-transparent',
  warning: 'bg-[var(--warn-bg)] text-[var(--warn-ink)] border border-transparent',
  error: 'bg-[var(--danger-soft)] text-[var(--danger)] border border-transparent',
  neutral: 'bg-[var(--surface-tint)] text-[var(--ink-2)] border border-[var(--rule)]',
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-[var(--accent-ink)]',
  'primary-container': 'bg-[var(--accent)]',
  secondary: 'bg-[var(--blaze)]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[var(--warn-border)]',
  error: 'bg-[var(--danger)]',
  neutral: 'bg-[var(--ink-2)]',
};

export function Badge({
  variant = 'neutral',
  dot = false,
  mono = false,
  className = '',
  title,
  children,
}: BadgeProps) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full shrink-0 text-xs leading-none font-semibold whitespace-nowrap ${
        mono ? 'font-mono tabular-nums' : 'font-sans'
      } ${BADGE_CLASSES[variant]} ${className}`}
    >
      {dot && (
        <span
          className={`w-2 h-2 rounded-full ${DOT_CLASSES[variant]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
