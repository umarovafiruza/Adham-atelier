'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { PillButton } from '@/components/ui/PillButton';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();
  const { loginAdmin } = useStore();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = loginAdmin(password);
    if (success) {
      router.push('/admin');
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-[#FFFFFD] border border-[#E4E3E1] p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#0D1216] text-white flex items-center justify-center mx-auto mb-3">
            <Lock size={20} />
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6B6B66] block">
            Boshqaruv Paneli
          </span>
          <h1 className="text-xl font-semibold text-[#0D1216]">
            Admin Kirish
          </h1>
          <p className="text-xs text-[#6B6B66]">
            Buyurtmalar va mahsulotlarni boshqarish tizimi
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
              Parol
            </label>
            <input
              type="password"
              required
              autoFocus
              placeholder="Parolni kiriting..."
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              className={`w-full h-11 px-3.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
                error ? 'border-[#B42318] ring-1 ring-[#B42318]' : 'border-[#CFCDC8] focus:border-[#0D1216]'
              }`}
            />
            {error && (
              <p className="text-[11px] text-[#B42318] mt-1.5">
                Noto‘g‘ri parol. Qaytadan urinib ko‘ring.
              </p>
            )}
          </div>

          <PillButton type="submit" variant="primary" size="md" fullWidth>
            <span>Tizimga kirish</span>
            <ArrowRight size={14} className="ml-2" />
          </PillButton>
        </form>
      </div>
    </div>
  );
}
