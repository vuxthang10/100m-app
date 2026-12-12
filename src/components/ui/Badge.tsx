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
  primary: 'bg-primary text-on-primary',
  'primary-container': 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  error: 'bg-error-container text-on-error-container',
  neutral: 'bg-surface-container text-on-surface border border-outline-variant',
};

const DOT_CLASSES: Record<BadgeVariant, string> = {
  primary: 'bg-on-primary',
  'primary-container': 'bg-on-primary-container',
  secondary: 'bg-secondary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  neutral: 'bg-outline',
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
      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full shrink-0 ${
        mono ? 'font-mono text-mono-sm tabular-nums' : 'font-label text-label-sm'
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
