'use client';

import React, { useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  ShoppingBag,
  Clock,
  BarChart3,
  ArrowRight,
  Award,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { PillButton } from '@/components/ui/PillButton';

export default function AdminDashboardPage() {
  const { orders, products, fetchOrders, fetchProducts } = useStore();

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, [fetchOrders, fetchProducts]);

  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const averageOrderValue = activeOrders.length > 0 ? Math.round(totalRevenue / activeOrders.length) : 0;
  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const recentOrders = orders.slice(0, 5);

  // Top-5 Best Selling Products
  const topProducts = useMemo(() => {
    const map = new Map<string, { title: string; qty: number; revenue: number; image: string }>();
    for (const order of activeOrders) {
      for (const item of order.items) {
        const existing = map.get(item.product.id);
        const itemRev = item.product.price * item.quantity;
        if (existing) {
          existing.qty += item.quantity;
          existing.revenue += itemRev;
        } else {
          map.set(item.product.id, {
            title: item.product.title,
            qty: item.quantity,
            revenue: itemRev,
            image: item.product.images[0] || '',
          });
        }
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.qty - a.qty || b.revenue - a.revenue)
      .slice(0, 5);
  }, [activeOrders]);

  // Revenue by Category Bar Chart
  const categoryStats = useMemo(() => {
    const map = new Map<string, number>();
    for (const order of activeOrders) {
      for (const item of order.items) {
        const cat = item.product.categoryName || 'Boshqa';
        map.set(cat, (map.get(cat) || 0) + item.product.price * item.quantity);
      }
    }
    const list = Array.from(map.entries())
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
    const max = list[0]?.amount || 1;
    return list.map((c) => ({ ...c, pct: Math.round((c.amount / max) * 100) }));
  }, [activeOrders]);

  const statusBadges: Record<string, { label: string; class: string }> = {
    pending: { label: 'Yangi', class: 'border border-[#0D1216] text-[#0D1216]' },
    confirmed: { label: 'Tasdiqlandi', class: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    shipped: { label: 'Yo‘lda', class: 'bg-blue-50 text-blue-700 border border-blue-200' },
    delivered: { label: 'Yetkazildi', class: 'bg-[#0D1216] text-white' },
    cancelled: { label: 'Bekor qilindi', class: 'bg-rose-50 text-[#B42318] border border-rose-200' },
  };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Top Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E3E1]">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
            Statistika & Moliyaviy Analitika
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium text-[#0D1216]">
            Boshqaruv Paneli
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin/products">
            <PillButton variant="primary" size="md">
              + Yangi mahsulot qo‘shish
            </PillButton>
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-5">
          <div className="flex items-center justify-between text-[#6B6B66] mb-3">
            <span className="text-xs uppercase font-medium tracking-wider">Jami Savdo</span>
            <TrendingUp size={16} />
          </div>
          <div className="text-xl font-bold text-[#0D1216] tabular-nums">
            {formatPrice(totalRevenue)}
          </div>
          <span className="text-[11px] text-emerald-600 font-medium block mt-1">
            Faol buyurtmalar hisobi
          </span>
        </div>

        <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-5">
          <div className="flex items-center justify-between text-[#6B6B66] mb-3">
            <span className="text-xs uppercase font-medium tracking-wider">O‘rtacha Chek (AOV)</span>
            <BarChart3 size={16} />
          </div>
          <div className="text-xl font-bold text-[#0D1216] tabular-nums">
            {formatPrice(averageOrderValue)}
          </div>
          <span className="text-[11px] text-[#6B6B66] block mt-1">
            1 ta buyurtma o‘rtacha qiymati
          </span>
        </div>

        <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-5">
          <div className="flex items-center justify-between text-[#6B6B66] mb-3">
            <span className="text-xs uppercase font-medium tracking-wider">Kutilayotgan</span>
            <Clock size={16} />
          </div>
          <div className="text-2xl font-bold text-[#0D1216]">
            {pendingOrders.length} ta
          </div>
          <span className="text-[11px] text-amber-600 font-medium block mt-1">
            Aloqaga chiqish kerak
          </span>
        </div>

        <div className="bg-[#FFFFFD] border border-[#E4E3E1] p-5">
          <div className="flex items-center justify-between text-[#6B6B66] mb-3">
            <span className="text-xs uppercase font-medium tracking-wider">Jami Buyurtmalar</span>
            <ShoppingBag size={16} />
          </div>
          <div className="text-2xl font-bold text-[#0D1216]">
            {orders.length} ta ({products.length} model)
          </div>
          <span className="text-[11px] text-[#6B6B66] block mt-1">
            Barcha davr uchun
          </span>
        </div>
      </div>

      {/* Analytics Row: Category Chart + Top-5 Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Revenue Chart (6 cols) */}
        <div className="lg:col-span-6 bg-[#FFFFFD] border border-[#E4E3E1] p-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
              Toifalar bo‘yicha Tushum
            </h2>
            <BarChart3 size={16} className="text-[#6B6B66]" />
          </div>

          {categoryStats.length === 0 ? (
            <p className="text-xs text-[#6B6B66] py-8 text-center">Ma’lumotlar hali mavjud emas</p>
          ) : (
            <div className="space-y-4">
              {categoryStats.map((cat) => (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#0D1216]">{cat.name}</span>
                    <span className="font-semibold text-[#0D1216] tabular-nums">
                      {formatPrice(cat.amount)}
                    </span>
                  </div>
                  <div className="h-2 bg-[#EDEEE9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D1216] rounded-full transition-all duration-700"
                      style={{ width: `${cat.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top-5 Best Selling Products (6 cols) */}
        <div className="lg:col-span-6 bg-[#FFFFFD] border border-[#E4E3E1] p-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
              Top-5 Eng Ko‘p Sotilgan Kiyimlar
            </h2>
            <Award size={16} className="text-[#6B6B66]" />
          </div>

          {topProducts.length === 0 ? (
            <p className="text-xs text-[#6B6B66] py-8 text-center">Sotuvlar hali mavjud emas</p>
          ) : (
            <div className="divide-y divide-[#E4E3E1]">
              {topProducts.map((item, idx) => (
                <div key={item.title} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono font-bold text-[#6B6B66] w-4">
                      {idx + 1}.
                    </span>
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        className="w-9 h-12 object-cover bg-[#EDEEE9] shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-[#0D1216] block truncate">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-[#6B6B66]">
                        {item.qty} dona sotilgan
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#0D1216] tabular-nums whitespace-nowrap">
                    {formatPrice(item.revenue)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-[#FFFFFD] border border-[#E4E3E1]">
        <div className="p-5 border-b border-[#E4E3E1] flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0D1216]">
            Oxirgi tushgan buyurtmalar
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs text-[#6B6B66] hover:text-[#0D1216] font-medium flex items-center gap-1 group"
          >
            <span>Barcha buyurtmalar</span>
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E4E3E1] bg-[#F9F8F6] text-[#6B6B66] uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-5">Buyurtma ID</th>
                <th className="py-3.5 px-5">Xaridor</th>
                <th className="py-3.5 px-5">Telefon</th>
                <th className="py-3.5 px-5">Tarkibi</th>
                <th className="py-3.5 px-5">Jami Summa</th>
                <th className="py-3.5 px-5">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E3E1]">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#6B6B66]">
                    Hozircha buyurtmalar mavjud emas.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => {
                  const badge = statusBadges[order.status] || statusBadges.pending;
                  return (
                    <tr key={order.id} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-4 px-5 font-mono font-medium text-[#0D1216]">
                        {order.id}
                      </td>
                      <td className="py-4 px-5 font-medium text-[#0D1216]">
                        {order.customerName}
                      </td>
                      <td className="py-4 px-5 text-[#6B6B66]">
                        {order.customerPhone}
                      </td>
                      <td className="py-4 px-5 text-[#6B6B66]">
                        {order.items.length} ta kiyim ({order.items.map((i) => i.product.title).join(', ').slice(0, 30)}...)
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#0D1216] tabular-nums">
                        {formatPrice(order.totalAmount)}
                      </td>
                      <td className="py-4 px-5">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase ${badge.class}`}>
                          {badge.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
