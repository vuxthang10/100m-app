import React from 'react';

export interface PhaseStep {
  id: 'Base' | 'Build' | 'Peak' | 'Taper';
  desktopLabel: string;
  mobileLabel: string;
  status: 'done' | 'active' | 'upcoming';
}

interface PhaseProgressBarProps {
  steps: PhaseStep[];
  currentSummary?: string;
  percentComplete?: number;
}

export function PhaseProgressBar({
  steps,
  currentSummary,
  percentComplete,
}: PhaseProgressBarProps) {
  return (
    <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-on-primary-container/20">
      {(currentSummary || percentComplete !== undefined) && (
        <div className="flex sm:hidden items-center justify-between">
          {currentSummary && (
            <span className="font-label text-label-md text-on-primary">
              {currentSummary}
            </span>
          )}
          {percentComplete !== undefined && (
            <span className="font-mono text-mono-sm text-on-primary-container tabular-nums">
              {percentComplete}%
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-4 gap-gutter-xs sm:gap-gutter-sm">
        {steps.map((step) => (
          <div key={step.id} className="flex flex-col gap-gutter-xs">
            <div
              className={`h-1.5 sm:h-2 rounded-full ${
                step.status === 'done'
                  ? 'bg-on-primary-container'
                  : step.status === 'active'
                  ? 'bg-secondary-container'
                  : 'bg-on-primary-container/30'
              }`}
            />
            <span
              className={`font-label text-label-sm text-center sm:text-left ${
                step.status === 'active'
                  ? 'text-on-primary font-semibold'
                  : 'text-on-primary-container'
              }`}
            >
              <span className="hidden sm:inline">{step.desktopLabel}</span>
              <span className="sm:hidden">{step.mobileLabel}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface LinearProgressProps {
  value: number;
  tone?: 'primary' | 'secondary' | 'success';
  className?: string;
}

export function ProgressBar({
  value,
  tone = 'primary',
  className = '',
}: LinearProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillClass =
    tone === 'secondary'
      ? 'bg-secondary'
      : tone === 'success'
      ? 'bg-success'
      : 'bg-primary';

  return (
    <div
      className={`h-2 w-full rounded-full bg-surface-container-highest overflow-hidden ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-200 ${fillClass}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
