'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ShieldCheck, Lock, CheckCircle2, CreditCard, Loader2, ArrowLeft } from 'lucide-react';
import { Order } from '@/types';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';

export default function PaymentGatewayPage() {
  const params = useParams();
  const orderId = params.orderId as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [cardNumber, setCardNumber] = useState('8600 ');
  const [expiry, setExpiry] = useState('12/28');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    fetch(`/api/orders/${orderId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setOrder(data);
        if (data?.paymentStatus === 'paid') {
          setIsPaid(true);
        }
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  const handleFormatCard = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const groups = digits.match(/.{1,4}/g) || [];
    setCardNumber(groups.join(' '));
  };

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate secure gateway verification delay
    await new Promise((r) => setTimeout(r, 1200));

    try {
      const res = await fetch('/api/payments/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });

      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
        setIsPaid(true);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const providerConfig: Record<string, { name: string; color: string; desc: string }> = {
    payme: { name: 'Payme', color: '#00CCCC', desc: 'Uzcard / Humo kartalari orqali tezkor to‘lov' },
    click: { name: 'CLICK Up', color: '#0073FF', desc: 'Click tizimi orqali xavfsiz to‘lov' },
    uzum: { name: 'Uzum Bank', color: '#7000FF', desc: 'Uzum Pay ilovasi va kartalari orqali to‘lov' },
    card: { name: 'Visa / Mastercard', color: '#0D1216', desc: 'Xalqaro bank kartalari (Stripe)' },
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-xs text-[#6B6B66]">
        To‘lov sahifasi yuklanmoqda...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center">
        <h1 className="text-2xl font-medium text-[#0D1216] mb-3">Buyurtma topilmadi</h1>
        <Link href="/shop">
          <PillButton variant="primary" size="md">Katalogga qaytish</PillButton>
        </Link>
      </div>
    );
  }

  const provider = providerConfig[order.paymentMethod || 'payme'] || providerConfig.payme;

  if (isPaid) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-600 block mb-2">
          To‘lov muvaffaqiyatli amalga oshirildi
        </span>
        <h1 className="text-3xl font-medium text-[#0D1216] mb-4">
          Tashakkur, {order.customerName}!
        </h1>
        <p className="text-sm text-[#6B6B66] mb-2">
          Buyurtma: <strong className="text-[#0D1216] font-mono">{order.id}</strong> •{' '}
          <strong className="text-[#0D1216]">{formatPrice(order.totalAmount)}</strong>
        </p>
        <p className="text-xs text-[#6B6B66] max-w-md mx-auto mb-10 leading-relaxed">
          To‘lovingiz {provider.name} orqali tasdiqlandi. Kuryerimiz tez orada <strong className="text-[#0D1216]">{order.customerPhone}</strong> raqamiga bog‘lanadi.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <PillButton variant="primary" size="md">Bosh sahifaga qaytish</PillButton>
          </Link>
          <Link href="/shop">
            <PillButton variant="outline" size="md">Katalogni ko‘rish</PillButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
      <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-6 sm:p-10 space-y-6">
        {/* Provider Header */}
        <div className="flex items-center justify-between pb-5 border-b border-[#E4E3E1]">
          <div>
            <span
              className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-2"
              style={{ backgroundColor: provider.color }}
            >
              {provider.name}
            </span>
            <h1 className="text-lg font-semibold text-[#0D1216]">Onlayn To‘lov</h1>
            <p className="text-[11px] text-[#6B6B66]">{provider.desc}</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#6B6B66] block">
              To‘lov summasi
            </span>
            <span className="text-xl font-bold text-[#0D1216] tabular-nums">
              {formatPrice(order.totalAmount)}
            </span>
          </div>
        </div>

        {/* Order info */}
        <div className="bg-[#F9F8F6] border border-[#E4E3E1] p-4 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-[#6B6B66]">Buyurtma raqami:</span>
            <span className="font-mono font-semibold text-[#0D1216]">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B6B66]">Xaridor:</span>
            <span className="font-medium text-[#0D1216]">{order.customerName}</span>
          </div>
        </div>

        {/* Card Form */}
        <form onSubmit={handleConfirmPayment} className="space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
              Karta raqami *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                inputMode="numeric"
                placeholder="8600 0000 0000 0000"
                value={cardNumber}
                onChange={(e) => handleFormatCard(e.target.value)}
                className="w-full h-12 pl-4 pr-10 rounded-xl border border-[#CFCDC8] bg-white text-sm font-mono outline-none focus:border-[#0D1216]"
              />
              <CreditCard size={18} className="absolute right-3.5 top-3.5 text-[#6B6B66]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                Amal qilish muddati
              </label>
              <input
                type="text"
                required
                placeholder="MM/YY"
                maxLength={5}
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm font-mono outline-none focus:border-[#0D1216]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                CVV / SMS kod
              </label>
              <input
                type="password"
                placeholder="***"
                maxLength={4}
                defaultValue="123"
                className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm font-mono outline-none focus:border-[#0D1216]"
              />
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <PillButton
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isProcessing}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> To‘lov tekshirilmoqda...
                </span>
              ) : (
                `To‘lash — ${formatPrice(order.totalAmount)}`
              )}
            </PillButton>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#6B6B66]">
              <Lock size={12} />
              <span>256-bit SSL himoyalangan to‘lov shlyuzi</span>
            </div>
          </div>
        </form>

        <div className="pt-4 border-t border-[#E4E3E1] text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#6B6B66] hover:text-[#0D1216]"
          >
            <ArrowLeft size={14} />
            <span>Keyinroq to‘lash (Bosh sahifaga qaytish)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
