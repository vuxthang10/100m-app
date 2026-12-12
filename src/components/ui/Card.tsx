import React from 'react';

type CardVariant = 'elevated' | 'tonal' | 'primary' | 'warning' | 'interactive';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  elevated: 'bg-surface-container-lowest border border-outline-variant text-on-surface',
  tonal: 'bg-surface-container-low border border-outline-variant text-on-surface',
  primary: 'bg-primary text-on-primary border border-primary-container',
  warning: 'bg-warning-container text-on-warning-container border border-warning/30',
  interactive:
    'bg-surface-container-lowest border border-outline-variant hover:border-primary text-on-surface transition-colors duration-100 ease-out',
};

const PADDING_CLASSES: Record<'none' | 'sm' | 'md' | 'lg', string> = {
  none: '',
  sm: 'p-gutter-sm',
  md: 'p-gutter-md',
  lg: 'p-gutter-lg',
};

export function Card({
  variant = 'elevated',
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-md ${VARIANT_CLASSES[variant]} ${PADDING_CLASSES[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
