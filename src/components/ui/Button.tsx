'use client';

import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] border border-transparent',
  secondary:
    'bg-[var(--blaze)] text-[var(--blaze-ink)] hover:opacity-90 border border-transparent',
  tonal:
    'bg-[var(--surface-tint)] text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--accent)]',
  outline:
    'bg-[var(--surface)] text-[var(--ink)] border border-[var(--rule)] hover:border-[var(--accent)]',
  ghost:
    'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-tint)] border border-transparent',
  danger:
    'bg-transparent text-[var(--danger)] hover:bg-[var(--danger-soft)] border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[34px] px-3 py-1.5 text-xs font-bold rounded-[8px]',
  md: 'min-h-[38px] px-4 py-2 text-xs font-bold rounded-[8px]',
  lg: 'min-h-[42px] px-5 py-2.5 text-sm font-bold rounded-[8px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-100 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
