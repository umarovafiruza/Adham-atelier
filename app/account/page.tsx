'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  User,
  Phone,
  MapPin,
  Ruler,
  Package,
  LogOut,
  Check,
  Loader2,
  ArrowRight,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';

export default function CustomerAccountPage() {
  const {
    customerName,
    customerPhone,
    customerAddress,
    customerSizeProfile,
    isCustomerLoggedIn,
    setCustomerProfile,
    logoutCustomer,
    orders,
    fetchOrders,
  } = useStore();

  const [mounted, setMounted] = useState(false);

  // OTP Login state
  const [phoneInput, setPhoneInput] = useState(customerPhone || '+998 ');
  const [otpStep, setOtpStep] = useState<'phone' | 'code'>('phone');
  const [otpCode, setOtpCode] = useState('');
  const [demoHint, setDemoHint] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Profile Edit state
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editSize, setEditSize] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    setEditName(customerName || '');
    setEditAddress(customerAddress || '');
    setEditSize(customerSizeProfile || '');
    if (customerPhone) setPhoneInput(customerPhone);
  }, [customerName, customerAddress, customerSizeProfile, customerPhone]);

  if (!mounted) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', phone: phoneInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Kod yuborilmadi');

      if (data.demoCode) setDemoHint(data.demoCode);
      setOtpStep('code');
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', phone: phoneInput, code: otpCode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Kod noto‘g‘ri');

      setCustomerProfile({
        phone: phoneInput,
        isLoggedIn: true,
      });
    } catch (err: any) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomerProfile({
      name: editName,
      address: editAddress,
      sizeProfile: editSize,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  // Match orders for this customer phone (or show all orders placed by same name if phone matches)
  const cleanCustomerPhone = customerPhone.replace(/\D/g, '');
  const myOrders = orders.filter((o) => {
    if (!cleanCustomerPhone) return false;
    return o.customerPhone.replace(/\D/g, '').includes(cleanCustomerPhone.slice(-9));
  });

  const trackingSteps = [
    { key: 'pending', label: 'Qabul qilindi', icon: Clock },
    { key: 'confirmed', label: 'Tayyorlanmoqda', icon: Package },
    { key: 'shipped', label: 'Yo‘lda', icon: Truck },
    { key: 'delivered', label: 'Yetkazildi', icon: CheckCircle2 },
  ];

  const getStepIndex = (status: string) => {
    const idx = trackingSteps.findIndex((s) => s.key === status);
    return idx === -1 ? 0 : idx;
  };

  // NOT LOGGED IN: SMS OTP LOGIN SCREEN
  if (!isCustomerLoggedIn) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-[#FFFFFD] border border-[#E4E3E1] p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#0D1216] text-white flex items-center justify-center mx-auto mb-3">
              <Phone size={20} />
            </div>
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#6B6B66] block">
              Shaxsiy Kabinet
            </span>
            <h1 className="text-2xl font-medium text-[#0D1216]">
              Telefon orqali kirish
            </h1>
            <p className="text-xs text-[#6B6B66]">
              Buyurtmalaringizni kuzatish va manzillarni saqlash uchun 4 xonali SMS kod orqali kiring
            </p>
          </div>

          {otpStep === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Telefon raqamingiz *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+998 90 123 45 67"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-sm font-mono outline-none focus:border-[#0D1216]"
                />
              </div>

              {authError && (
                <p className="text-xs text-[#B42318]">{authError}</p>
              )}

              <PillButton type="submit" variant="primary" size="lg" fullWidth disabled={authLoading}>
                {authLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <span>SMS kod olish</span>
                    <ArrowRight size={15} className="ml-2" />
                  </>
                )}
              </PillButton>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#0D1216]">
                    4 xonali kodni kiriting
                  </label>
                  <button
                    type="button"
                    onClick={() => setOtpStep('phone')}
                    className="text-[11px] text-[#6B6B66] underline cursor-pointer"
                  >
                    Raqamni o‘zgartirish
                  </button>
                </div>
                <input
                  type="text"
                  required
                  maxLength={4}
                  autoFocus
                  inputMode="numeric"
                  placeholder="• • • •"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-[#CFCDC8] bg-white text-center text-lg tracking-[0.5em] font-mono outline-none focus:border-[#0D1216]"
                />
                {demoHint && (
                  <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg mt-2 text-center">
                    SMS Test kodi: <strong className="font-mono">{demoHint}</strong> (yoki <code className="font-mono">1234</code>)
                  </p>
                )}
              </div>

              {authError && (
                <p className="text-xs text-[#B42318] text-center">{authError}</p>
              )}

              <PillButton type="submit" variant="primary" size="lg" fullWidth disabled={authLoading}>
                {authLoading ? <Loader2 size={16} className="animate-spin" /> : 'Tasdiqlash va Kirish'}
              </PillButton>
            </form>
          )}
        </div>
      </div>
    );
  }

  // LOGGED IN: CUSTOMER DASHBOARD
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E3E1]">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
            Shaxsiy Kabinet
          </span>
          <h1 className="text-3xl font-medium text-[#0D1216]">
            {customerName || 'Hurmatli mijoz'}
          </h1>
          <span className="text-xs text-[#6B6B66] font-mono mt-1 block">
            {customerPhone}
          </span>
        </div>

        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
        >
          <LogOut size={15} />
          <span>Kabinetdan chiqish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Profile & Size Preferences (5 cols) */}
        <div className="lg:col-span-5 bg-[#FFFFFD] border border-[#E4E3E1] p-6 sm:p-8 h-fit space-y-6">
          <div className="flex items-center gap-2.5 pb-4 border-b border-[#E4E3E1]">
            <User size={18} className="text-[#0D1216]" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
              Profil va O‘lchamlarim
            </h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                Ism va familiya
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Adham Karimov"
                className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                <MapPin size={12} className="inline mr-1" /> Saqlangan manzil
              </label>
              <input
                type="text"
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                placeholder="Toshkent sh., Yunusobod tumani..."
                className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                <Ruler size={12} className="inline mr-1" /> Shaxsiy o‘lcham profili
              </label>
              <input
                type="text"
                value={editSize}
                onChange={(e) => setEditSize(e.target.value)}
                placeholder="Masalan: Ustki kiyim L, Shim 32, Oyoq 43"
                className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs outline-none focus:border-[#0D1216]"
              />
            </div>

            {profileSaved && (
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                <Check size={14} /> Ma’lumotlar saqlandi! Buyurtma berishda avtomatik to‘ldiriladi.
              </div>
            )}

            <PillButton type="submit" variant="primary" size="md" fullWidth>
              Ma’lumotlarni saqlash
            </PillButton>
          </form>
        </div>

        {/* Right: My Orders & Tracking (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1]">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
              Mening Buyurtmalarim ({myOrders.length})
            </h2>
            <Link href="/shop" className="text-xs text-[#6B6B66] hover:text-[#0D1216] underline">
              Yangi xarid qilish
            </Link>
          </div>

          {myOrders.length === 0 ? (
            <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-12 text-center">
              <Package size={28} strokeWidth={1.5} className="text-[#6B6B66] mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-[#0D1216] mb-1">
                Sizda hali buyurtmalar yo‘q
              </h3>
              <p className="text-xs text-[#6B6B66] mb-6">
                Katalogdan kiyim tanlab buyurtma berganingizda, shu yerda kuryer holatini kuzatishingiz mumkin.
              </p>
              <Link href="/shop">
                <PillButton variant="primary" size="md">
                  Katalogga o‘tish
                </PillButton>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {myOrders.map((order) => {
                const currentIdx = getStepIndex(order.status);
                const isCancelled = order.status === 'cancelled';

                return (
                  <div
                    key={order.id}
                    className="bg-[#FFFFFD] border border-[#E4E3E1] p-5 sm:p-6 space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E4E3E1]">
                      <div>
                        <span className="font-mono text-sm font-bold text-[#0D1216]">
                          {order.id}
                        </span>
                        <span className="text-[11px] text-[#6B6B66] ml-3">
                          {new Date(order.createdAt).toLocaleDateString('uz-UZ')}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#0D1216] tabular-nums">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>

                    {/* Visual Tracking Progress Bar */}
                    {isCancelled ? (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-[#B42318] text-xs flex items-center gap-2">
                        <XCircle size={16} />
                        <span>Ushbu buyurtma bekor qilingan</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-2 pt-1">
                        {trackingSteps.map((step, idx) => {
                          const Icon = step.icon;
                          const isCompleted = idx <= currentIdx;
                          return (
                            <div key={step.key} className="flex flex-col items-center text-center">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-colors ${
                                  isCompleted
                                    ? 'bg-[#0D1216] text-white'
                                    : 'bg-[#EDEEE9] text-[#A1A1AA]'
                                }`}
                              >
                                <Icon size={14} />
                              </div>
                              <span
                                className={`text-[10px] font-medium leading-tight ${
                                  isCompleted ? 'text-[#0D1216]' : 'text-[#A1A1AA]'
                                }`}
                              >
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Items summary */}
                    <div className="pt-3 border-t border-[#E4E3E1] space-y-2">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <span className="text-[#0D1216]">
                            {item.product.title} ({item.selectedSize}, {item.selectedColor}) × {item.quantity}
                          </span>
                          <span className="text-[#6B6B66] tabular-nums">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
