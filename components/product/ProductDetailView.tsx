'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Check, X, ShieldCheck, Truck, RefreshCw, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { PillButton } from '@/components/ui/PillButton';
import { SizeSelector } from '@/components/ui/SizeSelector';
import { ColorSwatch } from '@/components/ui/ColorSwatch';
import { Accordion } from '@/components/ui/Accordion';
import { ProductCard } from '@/components/product/ProductCard';

interface ProductDetailViewProps {
  product: Product;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.availableSizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(
    product.availableColors[0]?.name || 'Obsidian Black'
  );
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState<boolean>(false);
  const [isButtonAdded, setIsButtonAdded] = useState<boolean>(false);
  const [shakeSizes, setShakeSizes] = useState<boolean>(false);

  const { addToCart, toggleWishlist, isInWishlist, products } = useStore();
  const isFavorited = isInWishlist(product.id);

  // Complementary products for "Obrazni to'ldiring" (different categories)
  const completeLookProducts = products
    .filter((p) => p.id !== product.id && p.categoryId !== product.categoryId)
    .slice(0, 4);

  // Variant & Stock calculation
  const currentVariant = product.variants?.find(
    (v) => v.size === selectedSize && v.colorName === selectedColor
  );

  const outOfStockSizes = product.variants
    ? product.availableSizes.filter((size) => {
        const v = product.variants.find(
          (variant) => variant.size === size && variant.colorName === selectedColor
        );
        return v ? v.stockCount <= 0 : false;
      })
    : [];

  const isCurrentOutOfStock = outOfStockSizes.includes(selectedSize);
  const currentStockCount = currentVariant?.stockCount ?? 5;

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

    // Switch gallery image to match the selected color index
    const colorIndex = product.availableColors.findIndex((c) => c.name === colorName);
    if (colorIndex !== -1 && product.images.length > 1) {
      setActiveImageIndex(colorIndex % product.images.length);
    }

    // If current selectedSize is out of stock in the new color, auto-select an available size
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

  const handleAddToCart = () => {
    if (isCurrentOutOfStock) {
      setShakeSizes(true);
      setTimeout(() => setShakeSizes(false), 450);
      return;
    }
    addToCart(product, selectedSize, selectedColor, 1);
    setAddedToast(true);
    setIsButtonAdded(true);
    setTimeout(() => setIsButtonAdded(false), 1500);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const accordionItems = [
    {
      id: 'info',
      title: 'Mahsulot haqida',
      content: (
        <div className="space-y-2">
          <p>{product.description}</p>
          {product.details.modelMeasurements && (
            <p className="text-[11px] text-[#A1A1AA] pt-1">
              📏 {product.details.modelMeasurements}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'details',
      title: 'Tafsilotlar & Tarkibi',
      content: (
        <div className="space-y-2.5">
          <div>
            <span className="font-medium text-[#0D1216] block">Tarkibi:</span>
            <span>{product.details.composition}</span>
          </div>
          <div>
            <span className="font-medium text-[#0D1216] block">Kelib chiqishi:</span>
            <span>{product.details.origin}</span>
          </div>
          <div>
            <span className="font-medium text-[#0D1216] block">Parvarish:</span>
            <ul className="list-disc pl-4 space-y-1 pt-1">
              {product.details.care.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'delivery',
      title: 'Yetkazib berish & Qaytarish',
      content: (
        <div className="space-y-2">
          <p>{product.deliveryInfo}</p>
          <div className="pt-2 flex items-center gap-2 text-[11px] text-[#0D1216]">
            <Check size={14} className="text-emerald-600" />
            <span>14 kun ichida kiyimni almashtirish yoki qaytarish imkoni</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#F9F8F6] min-h-[calc(100vh-64px)]">
      {/* Toast Notification */}
      {addedToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#0D1216] text-[#F9F8F6] px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-3 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          <Check size={16} className="text-emerald-400" />
          <span>Savatga muvaffaqiyatli qo‘shildi</span>
        </div>
      )}

      {/* 3-COLUMN DESKTOP ARCHITECTURE */}
      <div className="w-full max-w-[1536px] mx-auto lg:grid lg:grid-cols-12 min-h-[calc(100vh-64px)] border-x border-[#E4E3E1]">
        
        {/* LEFT COLUMN: ~28% */}
        <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E4E3E1] bg-[#FFFFFD]">
          <div>
            {/* Breadcrumbs */}
            <nav className="text-[11px] uppercase tracking-wider text-[#6B6B66] mb-8 flex items-center gap-2">
              <Link href="/" className="hover:text-[#0D1216] transition-colors">
                Bosh sahifa
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-[#0D1216] transition-colors">
                Katalog
              </Link>
              <span>/</span>
              <span className="text-[#0D1216] font-medium">{product.categoryName}</span>
            </nav>

            {/* Title & Price */}
            <div className="space-y-2 mb-10">
              <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0D1216] leading-snug">
                {product.title}
              </h1>
              <div className="text-xl sm:text-2xl font-medium tracking-tight text-[#0D1216] tabular-nums">
                {formatPrice(product.price)}
              </div>
            </div>
          </div>

          {/* Bottom Accordions in Left Column */}
          <div className="pt-8">
            <Accordion items={accordionItems} defaultOpenId="info" />
          </div>
        </div>

        {/* CENTER COLUMN: ~44% - Gallery */}
        <div className="lg:col-span-6 bg-white flex flex-col items-center justify-center p-4 sm:p-8 lg:p-12 relative overflow-hidden">
          {/* Main Hero Image (D1: fade on switch) */}
          <div className="relative w-full aspect-3/4 max-h-[720px] bg-[#EDEEE9] overflow-hidden group">
            <img
              key={activeImageIndex}
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.title}
              className="img-fade w-full h-full object-cover object-top md:group-hover:scale-[1.03] transition-transform duration-700"
            />
          </div>

          {/* Thumbnail Gallery Row */}
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-6">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectImage(idx)}
                  className={`w-14 h-18 bg-[#EDEEE9] overflow-hidden border transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-[#0D1216] ring-1 ring-[#0D1216]'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: ~28% */}
        <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E4E3E1] bg-[#FFFFFD]">
          <div className="space-y-8">
            {/* Size Selector with out-of-stock sizes passed */}
            <div className={shakeSizes ? 'shake' : ''}>
              <SizeSelector
                sizes={product.availableSizes}
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
                outOfStockSizes={outOfStockSizes}
                onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
              />

              {/* Stock status indicator */}
              {isCurrentOutOfStock ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#B42318] font-medium mt-2">
                  <AlertCircle size={14} /> Ushbu o‘lcham sotuvda qolmagan
                </span>
              ) : currentStockCount <= 3 ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-amber-700 font-medium mt-2">
                  ⚠️ Sotuvda faqat {currentStockCount} dona qoldi
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-medium mt-2">
                  <Check size={14} /> Sotuvda mavjud ({currentStockCount} dona)
                </span>
              )}
            </div>

            {/* Color Swatch */}
            <ColorSwatch
              colors={product.availableColors}
              selectedColor={selectedColor}
              onSelectColor={handleSelectColor}
            />

            {/* Micro value props */}
            <div className="pt-6 border-t border-[#E4E3E1] space-y-3 text-xs text-[#6B6B66]">
              <div className="flex items-center gap-3">
                <Truck size={16} strokeWidth={1.5} className="text-[#0D1216] shrink-0" />
                <span>Toshkent bo‘ylab 24 soat ichida kuryer bilan bepul yetkazish</span>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw size={16} strokeWidth={1.5} className="text-[#0D1216] shrink-0" />
                <span>14 kun ichida qaytarish va almashtirish kafolati</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck size={16} strokeWidth={1.5} className="text-[#0D1216] shrink-0" />
                <span>100% asl sifatli premium xomashyo</span>
              </div>
            </div>
          </div>

          {/* Bottom Actions Row */}
          <div className="pt-10 space-y-4">
            <div className="flex items-center gap-3">
              {/* Wishlist button */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`h-[52px] w-[52px] shrink-0 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                  isFavorited
                    ? 'bg-[#E11D48] text-white border-[#E11D48]'
                    : 'bg-white text-[#0D1216] border-[#E4E3E1] hover:border-[#0D1216]'
                }`}
                aria-label="Sevimlilarga saqlash"
              >
                <Heart size={18} fill={isFavorited ? 'currentColor' : 'none'} strokeWidth={1.5} />
              </button>

              {/* Primary Add to Cart CTA (D7: morphs to Qo'shildi) */}
              <PillButton
                variant="primary"
                size="lg"
                fullWidth
                disabled={isCurrentOutOfStock}
                onClick={handleAddToCart}
                className="shadow-lg hover:shadow-xl"
              >
                {isCurrentOutOfStock
                  ? 'Sotuvda tugadi'
                  : isButtonAdded
                  ? 'Qo‘shildi ✓'
                  : 'Savatga qo‘shish'}
              </PillButton>
            </div>

            <p className="text-[11px] text-center text-[#A1A1AA] tracking-wider uppercase">
              O‘lcham: {selectedSize} • Rang: {selectedColor}
            </p>
          </div>
        </div>
      </div>

      {/* SIZE GUIDE MODAL */}
      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsSizeGuideOpen(false)}
          />
          <div className="relative bg-white w-full max-w-lg p-6 sm:p-8 shadow-2xl border border-[#E4E3E1]">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
                O‘lchamlar Jadvali (Size Guide)
              </h3>
              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="p-1 text-[#6B6B66] hover:text-[#0D1216] rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-6 overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E3E1] text-[#6B6B66] uppercase text-[10px] tracking-wider">
                    <th className="py-2.5">O‘lcham</th>
                    <th className="py-2.5">Bo‘y (sm)</th>
                    <th className="py-2.5">Ko‘krak (sm)</th>
                    <th className="py-2.5">Bel (sm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F5]">
                  <tr>
                    <td className="py-3 font-semibold">S</td>
                    <td className="py-3">170 - 176</td>
                    <td className="py-3">92 - 96</td>
                    <td className="py-3">78 - 82</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">M</td>
                    <td className="py-3">174 - 180</td>
                    <td className="py-3">96 - 102</td>
                    <td className="py-3">82 - 88</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">L</td>
                    <td className="py-3">178 - 185</td>
                    <td className="py-3">102 - 108</td>
                    <td className="py-3">88 - 94</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">XL</td>
                    <td className="py-3">182 - 190</td>
                    <td className="py-3">108 - 114</td>
                    <td className="py-3">94 - 102</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pt-2 text-right">
              <PillButton
                variant="primary"
                size="md"
                onClick={() => setIsSizeGuideOpen(false)}
              >
                Tushunarli
              </PillButton>
            </div>
          </div>
        </div>
      )}
      {/* COMPLETE THE LOOK SECTION */}
      {completeLookProducts.length > 0 && (
        <section className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#E4E3E1] bg-[#F9F8F6]">
          <div className="flex items-center justify-between pb-6 border-b border-[#E4E3E1] mb-8">
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
                Uslub Tavsiyasi
              </span>
              <h2 className="text-xl sm:text-2xl font-medium text-[#0D1216]">
                Obrazni to‘ldiring
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-wider font-semibold text-[#0D1216] hover:underline"
            >
              Katalogga o‘tish →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
            {completeLookProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
