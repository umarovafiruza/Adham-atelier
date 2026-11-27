'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Banknote, CreditCard, Smartphone, Loader2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';
import { Order } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    getCartTotal,
    getDiscountAmount,
    promoCode,
    discountPercent,
    createOrder,
    customerName,
    customerPhone,
    customerAddress,
  } = useStore();
  const total = getCartTotal();
  const discount = getDiscountAmount();
  const discountedTotal = Math.max(0, total - discount);
  const deliveryFee = discountedTotal >= 500000 ? 0 : 30000;
  const grandTotal = discountedTotal + deliveryFee;

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('cash');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: prev.name || customerName || '',
      phone: prev.phone || customerPhone || '',
      address: prev.address || customerAddress || '',
    }));
  }, [customerName, customerPhone, customerAddress]);

  const paymentOptions: {
    id: NonNullable<Order['paymentMethod']>;
    title: string;
    subtitle: string;
    badge?: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'cash',
      title: 'Kuryerga naqd / karta',
      subtitle: 'Buyurtma yetkazilganda to‘lash',
      icon: <Banknote size={18} />,
    },
    {
      id: 'payme',
      title: 'Payme',
      subtitle: 'Uzcard / Humo kartalari orqali',
      badge: 'Tezkor',
      icon: <Smartphone size={18} className="text-[#00CCCC]" />,
    },
    {
      id: 'click',
      title: 'Click Up',
      subtitle: 'Click ilovasi orqali onlayn to‘lov',
      icon: <Smartphone size={18} className="text-[#0073FF]" />,
    },
    {
      id: 'uzum',
      title: 'Uzum Bank',
      subtitle: 'Uzum orqali xavfsiz to‘lov',
      icon: <Smartphone size={18} className="text-[#7000FF]" />,
    },
    {
      id: 'card',
      title: 'Visa / Mastercard',
      subtitle: 'Xalqaro bank kartalari (Stripe)',
      icon: <CreditCard size={18} />,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const orderId = await createOrder({
        customerName: formData.name,
        customerPhone: formData.phone,
        deliveryAddress: formData.address,
        notes: formData.notes,
        paymentMethod,
        items: cart,
        totalAmount: grandTotal,
      });

      if (paymentMethod && paymentMethod !== 'cash') {
        router.push(`/payment/${orderId}`);
        return;
      }

      setCreatedOrderId(orderId);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600 block mb-2">
          Buyurtma qabul qilindi
        </span>
        <h1 className="text-3xl font-medium text-[#0D1216] mb-4">
          Tashakkur, {formData.name}!
        </h1>
        <p className="text-sm text-[#6B6B66] mb-2">
          Buyurtma raqamingiz: <strong className="text-[#0D1216] font-mono">{createdOrderId}</strong>
        </p>
        <p className="text-xs text-[#6B6B66] max-w-md mx-auto mb-8 leading-relaxed">
          Tez orada menejerimiz <strong className="text-[#0D1216]">{formData.phone}</strong> raqamiga buyurtmani tasdiqlash va kuryer yetkazish vaqtini kelishish uchun aloqaga chiqadi.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <PillButton variant="primary" size="md">
              Bosh sahifaga qaytish
            </PillButton>
          </Link>
          <Link href="/shop">
            <PillButton variant="outline" size="md">
              Katalogni ko‘rish
            </PillButton>
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-medium text-[#0D1216] mb-3">
          Savatchangiz bo‘sh
        </h2>
        <p className="text-xs text-[#6B6B66] mb-8">
          Buyurtma berish uchun avval kiyim tanlang.
        </p>
        <Link href="/shop">
          <PillButton variant="primary" size="md">
            Katalogga o‘tish
          </PillButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#E4E3E1] mb-10">
        <h1 className="text-3xl font-medium text-[#0D1216]">
          Buyurtmani rasmiylashtirish
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Form */}
        <div className="lg:col-span-7 bg-[#FFFFFD] border border-[#E4E3E1] p-6 sm:p-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216] mb-6">
            Mijoz ma’lumotlari & To‘lov usuli
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-2">
                Ism va familiya *
              </label>
              <input
                type="text"
                required
                placeholder="Masalan: Adham Karimov"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm outline-none focus:border-[#0D1216] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-2">
                Telefon raqam *
              </label>
              <input
                type="tel"
                required
                placeholder="+998 90 123 45 67"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm outline-none focus:border-[#0D1216] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-2">
                Yetkazib berish manzili *
              </label>
              <input
                type="text"
                required
                placeholder="Shahar, tuman, ko‘cha va uy raqami"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm outline-none focus:border-[#0D1216] transition-colors"
              />
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-3">
                To‘lov turini tanlang *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentOptions.map((opt) => {
                  const isSelected = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? 'border-[#0D1216] bg-[#F9F8F6] ring-1 ring-[#0D1216]'
                          : 'border-[#E4E3E1] bg-white hover:border-[#CFCDC8]'
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">{opt.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-[#0D1216]">
                            {opt.title}
                          </span>
                          {opt.badge && (
                            <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full bg-[#0D1216] text-white">
                              {opt.badge}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#6B6B66] block mt-0.5">
                          {opt.subtitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-2">
                Qo‘shimcha izoh (ixtiyoriy)
              </label>
              <textarea
                rows={2}
                placeholder="Podyezd kodi, qulay vaqt yoki o‘lcham bo‘yicha istaklar..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-4 rounded-xl border border-[#CFCDC8] bg-white text-sm outline-none focus:border-[#0D1216] transition-colors resize-none"
              />
            </div>

            <div className="pt-4">
              <PillButton
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin" /> Buyurtma yaratilmoqda...
                  </span>
                ) : paymentMethod === 'cash' ? (
                  `Buyurtmani tasdiqlash — ${formatPrice(grandTotal)}`
                ) : (
                  `To‘lovga o‘tish — ${formatPrice(grandTotal)}`
                )}
              </PillButton>
            </div>
          </form>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5 bg-[#FFFFFD] border border-[#E4E3E1] p-6 sm:p-8 h-fit">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216] pb-4 border-b border-[#E4E3E1] mb-6">
            Buyurtma tarkibi ({cart.length})
          </h2>

          <div className="divide-y divide-[#E4E3E1] max-h-96 overflow-y-auto mb-6 pr-2">
            {cart.map((item) => (
              <div key={item.id} className="py-4 flex gap-4">
                <img
                  src={item.product.images[0]}
                  alt={item.product.title}
                  className="w-16 h-20 object-cover bg-[#EDEEE9] shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-medium text-[#0D1216] line-clamp-1">
                      {item.product.title}
                    </h4>
                    <p className="text-[11px] text-[#6B6B66] mt-0.5">
                      {item.selectedSize} / {item.selectedColor} • {item.quantity} dona
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#0D1216]">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E4E3E1] pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-[#6B6B66]">
              <span>Oraliq summa</span>
              <span className="text-[#0D1216] font-medium">{formatPrice(total)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Chegirma ({promoCode} −{discountPercent}%)</span>
                <span className="font-semibold">−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6B6B66]">
              <span>Yetkazib berish</span>
              <span className="text-emerald-600 font-medium">
                {deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="border-t border-[#E4E3E1] pt-3 flex justify-between text-sm font-semibold text-[#0D1216]">
              <span>Jami:</span>
              <span className="text-base">{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
