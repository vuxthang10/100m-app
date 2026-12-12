'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: 'md' | 'lg';
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  size = 'lg',
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-on-surface/50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-md"
    >
      <div
        className={`w-full ${
          size === 'md' ? 'sm:max-w-md' : 'sm:max-w-lg'
        } bg-surface-container-lowest rounded-t-lg sm:rounded-md p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md border-t sm:border border-outline-variant max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg sm:text-headline-md text-on-surface">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-gutter-xs rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
