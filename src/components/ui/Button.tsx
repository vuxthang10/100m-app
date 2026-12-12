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
    'bg-primary text-on-primary hover:bg-primary-container border border-transparent',
  secondary:
    'bg-secondary text-on-secondary hover:opacity-90 border border-transparent',
  tonal:
    'bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary',
  outline:
    'bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary',
  ghost:
    'bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent',
  danger:
    'bg-transparent text-error hover:bg-error-container/50 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-gutter-sm py-gutter-xs text-label-md rounded-[12px]',
  md: 'px-gutter-md py-gutter-sm text-label-md rounded-[12px]',
  lg: 'px-gutter-md py-2.5 text-label-lg rounded-[12px]',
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
      className={`inline-flex items-center justify-center gap-gutter-xs font-label transition-colors duration-100 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
