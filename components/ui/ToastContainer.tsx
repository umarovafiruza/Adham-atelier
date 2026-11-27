'use client';

import React from 'react';
import { Check, X } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';

export const ToastContainer: React.FC = () => {
  const { message, type, hideToast } = useToastStore();

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200"
    >
      <div className="flex items-center gap-3 bg-[#0D1216] text-[#F9F8F6] px-4 py-3 border border-white/15 shadow-xl min-w-[260px] max-w-[90vw]">
        <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0">
          <Check size={12} className={type === 'success' ? 'text-emerald-400' : 'text-white'} />
        </span>
        <span className="text-xs font-medium tracking-wide flex-1">{message}</span>
        <button
          type="button"
          onClick={hideToast}
          aria-label="Yopish"
          className="text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
