'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { ProductCard } from '@/components/product/ProductCard';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlCategory = searchParams.get('category') || 'all';
  const filterNew = searchParams.get('filter') === 'new';

  const { products, fetchProducts } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>(urlCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Sync state when Navbar links change URL searchParams
  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      router.push('/shop', { scroll: false });
    } else {
      router.push(`/shop?category=${catId}`, { scroll: false });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.categoryId === activeCategory);
    }

    if (filterNew) {
      list = list.filter((p) => p.isNewArrival);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [products, activeCategory, filterNew, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#E4E3E1]">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
            Katalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0D1216]">
            {filterNew ? 'Yangi Kolleksiya' : 'Erkaklar Kolleksiyasi'}
          </h1>
        </div>

        {/* Sort selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6B6B66]">Saralash:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-transparent border border-[#E4E3E1] rounded-full px-3 py-1.5 text-[#0D1216] font-medium outline-none cursor-pointer focus:border-[#0D1216]"
          >
            <option value="featured">Tavsiya etilgan</option>
            <option value="price-asc">Narx: Arzondan qimmatga</option>
            <option value="price-desc">Narx: Qimmatdan arzonga</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center">
          <h3 className="text-base font-semibold text-[#0D1216] mb-2">
            Hech qanday mahsulot topilmadi
          </h3>
          <p className="text-xs text-[#6B6B66] mb-6">
            Boshqa toifani tanlab ko‘ring yoki barcha mahsulotlarga qayting.
          </p>
          <button
            type="button"
            onClick={() => handleCategoryClick('all')}
            className="px-6 py-2.5 rounded-full bg-[#0D1216] text-white text-xs font-medium cursor-pointer"
          >
            Barcha kiyimlarni ko‘rish
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-20 text-center text-xs text-[#6B6B66]">Yuklanmoqda...</div>}>
      <ShopContent />
    </Suspense>
  );
}
