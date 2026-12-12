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
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        className={`w-full ${
          size === 'md' ? 'sm:max-w-md' : 'sm:max-w-lg'
        } bg-[var(--surface)] text-[var(--ink)] rounded-t-[14px] sm:rounded-[12px] p-5 sm:p-6 flex flex-col gap-4 border-t sm:border border-[var(--rule)] max-h-[90vh] overflow-y-auto shadow-xl`}
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--rule)]">
          <h2 className="text-lg font-bold tracking-tight text-[var(--ink)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-[8px] border border-[var(--rule)] text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--surface-tint)] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
