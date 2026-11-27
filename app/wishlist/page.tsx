'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { ProductCard } from '@/components/product/ProductCard';
import { PillButton } from '@/components/ui/PillButton';

export default function WishlistPage() {
  const { wishlist } = useStore();
  const favoriteProducts = MOCK_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#E4E3E1] mb-10">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
          Saqlanganlar
        </span>
        <h1 className="text-3xl font-medium text-[#0D1216]">
          Mening Sevimlilarim ({favoriteProducts.length})
        </h1>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="py-24 text-center bg-[#FFFFFD] border border-[#E4E3E1] p-12">
          <div className="w-16 h-16 rounded-full bg-[#EDEEE9] flex items-center justify-center text-[#6B6B66] mx-auto mb-4">
            <Heart size={24} strokeWidth={1.5} />
          </div>
          <h2 className="text-lg font-medium text-[#0D1216] mb-2">
            Sevimlilar ro‘yxati hozircha bo‘sh
          </h2>
          <p className="text-xs text-[#6B6B66] max-w-sm mx-auto mb-8">
            Katalogdan yoqqan kiyimlarni yurakcha tugmasi orqali shu yerga saqlab qo‘yishingiz mumkin.
          </p>
          <Link href="/shop">
            <PillButton variant="primary" size="md">
              Kolleksiyaga o‘tish
            </PillButton>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
