'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { X, ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { useToastStore } from '@/store/useToastStore';
import { PillButton } from '@/components/ui/PillButton';
import { SizeSelector } from '@/components/ui/SizeSelector';
import { ColorSwatch } from '@/components/ui/ColorSwatch';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  initialColor?: string;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  initialColor,
}) => {
  const { addToCart, openCart, toggleWishlist, isInWishlist, currency, locale } = useStore();
  const { showToast } = useToastStore();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (product) {
      const defaultColor = initialColor || product.availableColors[0]?.name || '';
      const colorIdx = product.availableColors.findIndex((c) => c.name === defaultColor);
      setSelectedColor(defaultColor);
      setActiveImageIndex(
        colorIdx > -1 && product.images.length > 1 ? colorIdx % product.images.length : 0
      );
      setSelectedSize(product.availableSizes[0] || '');
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen || !product) return null;

  const isFavorited = isInWishlist(product.id);

  const outOfStockSizes = product.variants
    ? product.availableSizes.filter((size) => {
        const v = product.variants.find(
          (variant) => variant.size === size && variant.colorName === selectedColor
        );
        return v ? v.stockCount <= 0 : false;
      })
    : [];

  const isCurrentOutOfStock = outOfStockSizes.includes(selectedSize);

  const handleSelectImage = (idx: number) => {
    setActiveImageIndex(idx);
    if (product.availableColors.length > 0) {
      const matchedColor = product.availableColors[idx % product.availableColors.length];
      if (matchedColor) {
        setSelectedColor(matchedColor.name);
      }
    }
  };

  const handleSelectColor = (colorName: string) => {
    setSelectedColor(colorName);

    const colorIndex = product.availableColors.findIndex((c) => c.name === colorName);
    if (colorIndex !== -1 && product.images.length > 1) {
      setActiveImageIndex(colorIndex % product.images.length);
    }

    if (product.variants && product.variants.length > 0) {
      const currentInNewColor = product.variants.find(
        (v) => v.size === selectedSize && v.colorName === colorName
      );
      if (currentInNewColor && currentInNewColor.stockCount <= 0) {
        const firstAvailable = product.availableSizes.find((s) => {
          const v = product.variants.find(
            (variant) => variant.size === s && variant.colorName === colorName
          );
          return !v || v.stockCount > 0;
        });
        if (firstAvailable) {
          setSelectedSize(firstAvailable);
        }
      }
    }
  };

  const handleAdd = () => {
    if (!selectedSize || !selectedColor || isCurrentOutOfStock) return;
    addToCart(product, selectedSize, selectedColor, 1);
    onClose();
    openCart();
    showToast(
      locale === 'ru'
        ? `${product.title} добавлен в корзину`
        : locale === 'en'
        ? `${product.title} added to bag`
        : `${product.title} savatchaga qo‘shildi`,
      'success'
    );
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs overflow-x-hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFFFFD] border border-[#E4E3E1] shadow-2xl overflow-x-hidden overflow-y-auto grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/90 border border-[#E4E3E1] flex items-center justify-center text-[#0D1216] hover:bg-[#0D1216] hover:text-white transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {/* Left: Image Gallery */}
        <div className="bg-[#EDEEE9] flex flex-col">
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={`${product.title} — ${selectedColor}`}
              className="w-full h-full object-cover object-top transition-opacity duration-300"
            />
            {product.isNewArrival && (
              <span className="absolute top-3 left-3 bg-[#FFFFFD] text-[#0D1216] text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full border border-[#E5E5E5]">
                {locale === 'ru' ? 'Новое' : locale === 'en' ? 'New' : 'Yangi'}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2 p-3 bg-white border-t border-[#E4E3E1] overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectImage(idx)}
                  className={`w-12 h-14 overflow-hidden border transition-all cursor-pointer shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-[#0D1216] opacity-100'
                      : 'border-[#E4E3E1] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Selectors */}
        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
                {product.categoryName}
              </span>
              <h2 className="text-xl font-medium text-[#0D1216] leading-snug pr-8">
                {product.title}
              </h2>
              <p className="text-lg font-semibold text-[#0D1216] mt-2 tabular-nums">
                {formatPrice(product.price, currency)}
              </p>
            </div>

            <p className="text-xs text-[#6B6B66] leading-relaxed line-clamp-3">
              {product.description}
            </p>

            <div className="pt-2 border-t border-[#E4E3E1] space-y-4">
              {product.availableColors.length > 0 && (
                <ColorSwatch
                  colors={product.availableColors}
                  selectedColor={selectedColor}
                  onSelectColor={handleSelectColor}
                />
              )}

              {product.availableSizes.length > 0 && (
                <SizeSelector
                  sizes={product.availableSizes}
                  selectedSize={selectedSize}
                  onSelectSize={setSelectedSize}
                  outOfStockSizes={outOfStockSizes}
                />
              )}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#E4E3E1]">
            <div className="flex gap-2">
              <PillButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAdd}
                disabled={!selectedSize || !selectedColor || isCurrentOutOfStock}
              >
                <ShoppingBag size={15} className="mr-2" />
                {isCurrentOutOfStock
                  ? locale === 'ru'
                    ? 'Нет в наличии'
                    : locale === 'en'
                    ? 'Out of Stock'
                    : 'Sotuvda yo‘q'
                  : locale === 'ru'
                  ? 'Добавить в корзину'
                  : locale === 'en'
                  ? 'Add to Bag'
                  : 'Savatchaga qo‘shish'}
              </PillButton>

              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product.id);
                  showToast(
                    isFavorited ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga saqlandi'
                  );
                }}
                aria-label="Sevimlilar"
                className={`w-[50px] h-[50px] rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  isFavorited
                    ? 'bg-[#E11D48] border-[#E11D48] text-white'
                    : 'bg-white border-[#E4E3E1] text-[#0D1216] hover:border-[#0D1216]'
                }`}
              >
                <Heart size={16} fill={isFavorited ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#6B6B66] hover:text-[#0D1216] py-1.5 transition-colors"
            >
              <span>
                {locale === 'ru'
                  ? 'Открыть страницу товара'
                  : locale === 'en'
                  ? 'View Full Details'
                  : 'To‘liq sahifaga o‘tish'}
              </span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
