'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const { products, fetchProducts } = useStore();
  const [query, setQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      fetchProducts();
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, fetchProducts]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.categoryName.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
    : products.filter((p) => p.isNewArrival).slice(0, 4);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-x-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0D1216]/60 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Search Container */}
      <div className="modal-enter relative z-10 w-full max-w-2xl bg-[#FFFFFD] border border-[#E4E3E1] shadow-2xl overflow-hidden">
        {/* Input Header */}
        <div className="flex items-center px-5 h-16 border-b border-[#E4E3E1]">
          <Search size={18} className="text-[#6B6B66] shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kiyim nomini yozing (masalan: Jacket, Shim, Ko‘ylak)..."
            className="flex-1 bg-transparent text-sm text-[#0D1216] outline-none placeholder:text-[#A1A1AA]"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#6B6B66] hover:text-[#0D1216] rounded-full cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B6B66]">
              {trimmed ? `Natijalar (${results.length})` : 'Tavsiya etilgan yangiliklar'}
            </span>
            <Link
              href="/shop"
              onClick={onClose}
              className="text-[11px] font-medium text-[#0D1216] hover:underline flex items-center gap-1"
            >
              <span>Katalogni ochish</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-[#0D1216] mb-1">
                "{query}" bo‘yicha kiyim topilmadi
              </p>
              <p className="text-xs text-[#6B6B66]">
                Boshqa so‘z bilan qidirib ko‘ring yoki katalogni ko‘ring.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E4E3E1]">
              {results.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/product/${prod.slug}`}
                  onClick={onClose}
                  className="py-3 flex items-center justify-between gap-4 hover:bg-[#F9F8F6] px-2 transition-colors group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-12 h-16 object-cover bg-[#EDEEE9] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-[#6B6B66] block">
                        {prod.categoryName}
                      </span>
                      <h4 className="text-sm font-medium text-[#0D1216] group-hover:underline truncate">
                        {prod.title}
                      </h4>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0D1216] tabular-nums whitespace-nowrap">
                    {formatPrice(prod.price)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
