'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';
import { TRANSLATIONS } from '@/lib/i18n';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    getCartTotal,
    getCartCount,
    promoCode,
    discountPercent,
    applyPromoCode,
    removePromoCode,
    getDiscountAmount,
    locale,
    currency,
  } = useStore();

  const t = TRANSLATIONS[locale].cart;

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const total = getCartTotal();
  const discount = getDiscountAmount();
  const discountedTotal = Math.max(0, total - discount);
  const count = getCartCount();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (!res.ok) {
      setPromoError(res.error || 'Noto‘g‘ri kod');
    } else {
      setPromoError('');
      setPromoInput('');
    }
  };

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="drawer-backdrop absolute inset-0 bg-black/40 backdrop-blur-xs"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="drawer-panel w-screen max-w-md bg-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="h-16 px-6 border-b border-[#E5E5E5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider uppercase text-[#0B0D12]">
                {t.title}
              </span>
              <span className="text-xs text-[#6E6E73]">({count})</span>
            </div>
            <button
              type="button"
              onClick={closeCart}
              className="p-2 text-[#6E6E73] hover:text-[#0B0D12] transition-colors cursor-pointer rounded-full hover:bg-[#F5F5F5]"
              aria-label="Yopish"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5E5E5]">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#6E6E73] mb-4">
                  <ShoppingBag size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-[#0B0D12] mb-1">
                  {t.emptyTitle}
                </h3>
                <p className="text-xs text-[#6E6E73] max-w-xs mb-6">
                  {t.emptyDesc}
                </p>
                <Link href="/shop" onClick={closeCart}>
                  <PillButton variant="primary" size="md">
                    {t.goShop}
                  </PillButton>
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="py-4 flex gap-4">
                  {/* Image linking to product */}
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-26 bg-[#F5F5F5] shrink-0 overflow-hidden block"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={closeCart}
                          className="text-xs font-semibold text-[#0B0D12] leading-snug hover:underline"
                        >
                          {item.product.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#6E6E73] hover:text-[#E11D48] transition-colors p-1 cursor-pointer"
                          title="O‘chirish"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-[11px] text-[#6E6E73]">
                        <span>O‘lcham: <strong className="text-[#0B0D12]">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span>Rang: <strong className="text-[#0B0D12]">{item.selectedColor}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2">
                      {/* Quantity stepper */}
                      <div className="inline-flex items-center border border-[#E5E5E5] rounded-full h-7 px-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#6E6E73] hover:text-[#0B0D12] transition-colors cursor-pointer"
                          aria-label="Kamaytirish"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#0B0D12]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#6E6E73] hover:text-[#0B0D12] transition-colors cursor-pointer"
                          aria-label="Oshirish"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-xs font-semibold text-[#0B0D12]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-[#E5E5E5] px-6 py-5 bg-[#FAFAFA] space-y-3">
              {/* Promo code */}
              {promoCode ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg text-xs">
                  <span className="text-emerald-800 font-medium flex items-center gap-1.5">
                    <Tag size={13} /> Promo-kod: <strong>{promoCode}</strong> (-{discountPercent}%)
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-[11px] text-[#B42318] underline cursor-pointer"
                  >
                    O‘chirish
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo-kod (masalan: ADHAM10)"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError('');
                      }}
                      className="flex-1 h-9 px-3 rounded-full border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
                    />
                    <button
                      type="submit"
                      className="h-9 px-4 rounded-full bg-[#EDEEE9] text-[#0D1216] text-xs font-semibold hover:bg-[#E2E3DD] cursor-pointer"
                    >
                      Qo‘llash
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[11px] text-[#B42318] px-2">{promoError}</p>
                  )}
                </form>
              )}

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6E6E73]">{t.subtotal}</span>
                  <span className="text-xs font-medium text-[#0B0D12]">
                    {formatPrice(total, currency)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-700">Chegirma ({discountPercent}%)</span>
                    <span className="text-xs font-semibold text-emerald-700">
                      −{formatPrice(discount, currency)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#6E6E73]">{t.delivery}</span>
                  <span className="text-xs font-medium text-emerald-600">
                    {discountedTotal >= 500000 ? t.free : formatPrice(30000, currency)}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#E5E5E5] pt-3 mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wider text-[#0B0D12]">
                  {t.total}
                </span>
                <span className="text-base font-bold text-[#0B0D12]">
                  {formatPrice(discountedTotal >= 500000 ? discountedTotal : discountedTotal + 30000, currency)}
                </span>
              </div>

              <Link href="/checkout" onClick={closeCart} className="block w-full">
                <PillButton variant="primary" size="lg" fullWidth className="group">
                  <span>{t.checkout}</span>
                  <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                </PillButton>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
