'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, Check } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';

export const Footer: React.FC = () => {
  const [contact, setContact] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToastStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubscribed(true);
    setContact('');
    showToast('Atelier Club ro‘yxatiga muvaffaqiyatli qo‘shildingiz!', 'success');
  };

  return (
    <footer className="bg-[#0D1216] text-[#F9F8F6] border-t border-[#0D1216]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Atelier Club Newsletter Strip */}
        <div className="reveal flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-14 mb-14 border-b border-white/10">
          <div className="max-w-md space-y-2">
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/50 block">
              Atelier Club • Yopiq To‘plamlar
            </span>
            <h3 className="text-lg sm:text-xl font-medium tracking-tight text-white">
              Yangi kolleksiyalar va maxsus takliflardan birinchi bo‘lib xabardor bo‘ling.
            </h3>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-emerald-300">
              <Check size={15} />
              <span>Rahmat! Siz Atelier Club a’zosiga aylandingiz.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto"
            >
              <input
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Email yoki Telegram (@username)"
                aria-label="Email yoki Telegram"
                className="h-11 px-5 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 min-w-[260px] sm:min-w-[300px]"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-full bg-white text-[#0D1216] hover:bg-zinc-200 transition-colors text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>Qo‘shilish</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16" data-stagger>
          {/* Col 1: Brand statement */}
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-[0.25em] uppercase block">
              ADHAM
            </span>
            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-xs">
              Zamonaviy va minimal erkaklar kiyimi atelyesi. Qat’iy shakllar, arxitekturaviy proporsiyalar va yuqori sifatli matolar uyg‘unligi.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white/50 mb-5">
              Katalog
            </h4>
            <ul className="space-y-3 text-xs tracking-wide">
              <li>
                <Link href="/shop" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Barcha kiyimlar
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jackets" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Kurtkalar & Palto
                </Link>
              </li>
              <li>
                <Link href="/shop?category=trousers" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Klassik & Keng shimlar
                </Link>
              </li>
              <li>
                <Link href="/shop?category=knitwear" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Trikotaj & Svitshotlar
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer care */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white/50 mb-5">
              Mijozlarga xizmat
            </h4>
            <ul className="space-y-3 text-xs tracking-wide">
              <li>
                <Link href="/shop" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Katalog
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-[#D4D4D8] hover:text-white transition-colors">
                  Sevimlilar
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-[#D4D4D8] hover:text-white transition-colors flex items-center gap-1.5">
                  <Shield size={13} />
                  <span>Admin Boshqaruv Paneli</span>
                </Link>
              </li>
              <li>
                <span className="text-[#D4D4D8]">Yetkazib berish (24 soat ichida)</span>
              </li>
              <li>
                <span className="text-[#D4D4D8]">14 kunlik qaytarish kafolati</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Studio */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white/50 mb-5">
              Atelier & Aloqa
            </h4>
            <div className="space-y-3 text-xs text-[#D4D4D8]">
              <p>Toshkent shahri, Mirzo Ulug‘bek tumani</p>
              <p>+998 (90) 123-45-67</p>
              <p className="text-[#71717A]">Dush - Yak: 10:00 - 21:00</p>
              <div className="pt-2 flex gap-4 text-xs font-medium tracking-widest uppercase">
                <a href="https://t.me" target="_blank" rel="noreferrer" className="text-white hover:underline">
                  Telegram
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white hover:underline">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#71717A] tracking-wider">
          <p>© 2026 ADHAM ATELIER. Barcha huquqlar himoyalangan.</p>
          <p className="mt-2 sm:mt-0">Architectural Luxury Menswear</p>
        </div>
      </div>
    </footer>
  );
};
