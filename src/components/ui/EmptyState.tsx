import React from 'react';
import { Card } from './Card';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
}: EmptyStateProps) {
  return (
    <Card
      variant="elevated"
      padding="lg"
      className="flex flex-col items-center justify-center text-center py-gutter-xl gap-gutter-md"
    >
      <div className="w-14 h-14 rounded-md bg-surface-container-low border border-outline-variant text-primary flex items-center justify-center">
        {icon}
      </div>
      <div className="max-w-md flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-title-lg text-on-surface">{title}</h3>
        <p className="font-body text-body-md text-on-surface-variant">
          {description}
        </p>
      </div>
      {(actionLabel || secondaryLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
          {actionLabel && onAction && (
            <Button variant="primary" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {secondaryLabel && onSecondary && (
            <Button variant="tonal" onClick={onSecondary}>
              {secondaryLabel}
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
