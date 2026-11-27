'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { useToastStore } from '@/store/useToastStore';
import { QuickViewModal } from '@/components/product/QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [mounted, setMounted] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const { toggleWishlist, isInWishlist, currency, locale } = useStore();
  const { showToast } = useToastStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isFavorited = mounted ? isInWishlist(product.id) : false;
  const activeCurrency = mounted ? currency : 'UZS';
  const activeLocale = mounted ? locale : 'uz';

  const primaryImage =
    product.images.length > 0
      ? product.images[selectedColorIdx % product.images.length]
      : '';
  const secondaryImage =
    product.images.length > 1
      ? product.images[(selectedColorIdx + 1) % product.images.length]
      : undefined;

  const activeColorName = product.availableColors[selectedColorIdx]?.name;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    showToast(
      isFavorited
        ? activeLocale === 'ru'
          ? 'Удалено из избранного'
          : activeLocale === 'en'
          ? 'Removed from wishlist'
          : 'Sevimlilardan olib tashlandi'
        : activeLocale === 'ru'
        ? 'Добавлено в избранное'
        : activeLocale === 'en'
        ? 'Saved to wishlist'
        : 'Sevimlilarga saqlandi',
      isFavorited ? 'default' : 'success'
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <div className="product-card-anim group relative flex flex-col bg-white border border-[#E5E5E5] transition-colors">
        {/* Badges / Wishlist & Quick View */}
        <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between pointer-events-none">
          {product.isNewArrival ? (
            <span className="bg-[#FFFFFD] text-[#0D1216] text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full border border-[#E5E5E5]">
              {activeLocale === 'ru' ? 'Новое' : activeLocale === 'en' ? 'New' : 'Yangi'}
            </span>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={handleQuickView}
              className="p-2 rounded-full bg-white/90 text-[#0B0D12] hover:bg-[#0D1216] hover:text-white border border-[#E5E5E5] transition-all cursor-pointer md:opacity-0 md:group-hover:opacity-100"
              aria-label="Tezkor ko‘rish"
              title="Tezkor ko‘rish"
            >
              <Eye size={14} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={handleWishlistClick}
              className={`p-2 rounded-full transition-all cursor-pointer ${
                isFavorited
                  ? 'bg-[#E11D48] text-white'
                  : 'bg-white/90 text-[#0B0D12] hover:bg-white hover:scale-105 border border-[#E5E5E5]'
              }`}
              aria-label="Sevimlilar"
            >
              <Heart size={14} fill={isFavorited ? 'currentColor' : 'none'} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Image container (strict aspect-[3/4] with absolute images so they never stack) */}
        <div className="product-card-img-wrap relative aspect-[3/4] w-full bg-[#EDEEE9] overflow-hidden block">
          <Link href={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={primaryImage}
              alt={`${product.title}${activeColorName ? ` — ${activeColorName}` : ''}`}
              className="product-card-img-main absolute inset-0 w-full h-full object-cover object-top"
            />
            {secondaryImage && (
              <img
                src={secondaryImage}
                alt={`${product.title} — 2`}
                className="product-card-img-second absolute inset-0 w-full h-full object-cover object-top"
              />
            )}
          </Link>

          {/* C2: Desktop quick-action bar opens Quick View */}
          <button
            type="button"
            onClick={handleQuickView}
            className="product-card-quick hidden md:flex items-center justify-center bg-[#0D1216]/90 hover:bg-[#0D1216] text-[#F9F8F6] py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] z-10 cursor-pointer w-full"
          >
            {activeLocale === 'ru'
              ? 'Быстрый просмотр →'
              : activeLocale === 'en'
              ? 'Quick View →'
              : 'Tezkor ko‘rish →'}
          </button>
        </div>

        {/* Product info footer */}
        <div className="p-4 border-t border-[#E5E5E5] flex flex-col justify-between flex-1 bg-white">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] tracking-wider uppercase text-[#6E6E73] truncate">
                {product.categoryName}
              </span>
              {product.availableColors.length > 0 && (
                <div className="flex items-center gap-1.5 shrink-0">
                  {product.availableColors.slice(0, 4).map((color, idx) => {
                    const isSelected = idx === selectedColorIdx;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedColorIdx(idx);
                        }}
                        title={color.name}
                        aria-label={`Rang: ${color.name}`}
                        className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${
                          isSelected
                            ? 'ring-1 ring-offset-1 ring-[#0D1216] scale-110 border-black/30'
                            : 'border-black/15 hover:scale-110'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
            <Link href={`/product/${product.slug}`}>
              <h3 className="text-xs sm:text-sm font-medium text-[#0D1216] leading-snug group-hover:underline underline-offset-4 line-clamp-1">
                {product.title}
              </h3>
            </Link>
          </div>

          <div className="mt-3 pt-2 flex items-center justify-between border-t border-[#FAFAFA]">
            <span className="text-xs sm:text-sm font-medium text-[#0D1216] tabular-nums">
              {formatPrice(product.price, activeCurrency)}
            </span>
            <Link
              href={`/product/${product.slug}`}
              className="text-[11px] text-[#6E6E73] hover:text-[#0D1216] font-medium tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {activeLocale === 'ru' ? 'Детали →' : activeLocale === 'en' ? 'View →' : 'Ko‘rish →'}
            </Link>
          </div>
        </div>
      </div>

      <QuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        initialColor={activeColorName}
      />
    </>
  );
};
