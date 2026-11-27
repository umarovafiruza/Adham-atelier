'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { PillButton } from '@/components/ui/PillButton';

export const WelcomeModal: React.FC = () => {
  const pathname = usePathname();
  const { customerName, setCustomerName } = useStore();
  const [mounted, setMounted] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't show on admin pages or before hydration or if customerName is already set
  if (!mounted || pathname.startsWith('/admin') || customerName.trim().length > 0) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed.length < 2) {
      setError(true);
      return;
    }
    setCustomerName(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-[#0D1216]/70 backdrop-blur-sm" />

      {/* Modal Card */}
      <div className="modal-enter relative z-10 bg-[#FFFFFD] w-full max-w-md border border-[#E4E3E1] p-8 sm:p-10 shadow-2xl">
        <div className="text-center space-y-2 mb-8">
          <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#6B6B66] block">
            ADHAM · ATELIER
          </span>
          <h2 className="text-2xl font-medium tracking-tight text-[#0D1216]">
            Xush kelibsiz
          </h2>
          <p className="text-xs text-[#6B6B66] leading-relaxed">
            Do‘konimizga kirish va shaxsiy xizmatdan foydalanish uchun ism va familiyangizni kiriting.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[#0D1216] mb-2">
              Ism va familiya *
            </label>
            <input
              type="text"
              required
              autoFocus
              placeholder="Masalan: Adham Karimov"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                setError(false);
              }}
              className={`w-full h-12 px-4 rounded-xl border bg-white text-sm text-[#0D1216] outline-none transition-colors ${
                error
                  ? 'border-[#B42318] ring-1 ring-[#B42318]'
                  : 'border-[#CFCDC8] focus:border-[#0D1216]'
              }`}
            />
            {error && (
              <p className="text-[11px] text-[#B42318] mt-1.5">
                Iltimos, ism va familiyangizni to‘liq kiriting.
              </p>
            )}
          </div>

          <PillButton type="submit" variant="primary" size="lg" fullWidth>
            <span>Saytga kirish</span>
            <ArrowRight size={16} className="ml-2" />
          </PillButton>
        </form>
      </div>
    </div>
  );
};
