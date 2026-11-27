'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { formatPrice } from '@/lib/utils';
import { Order } from '@/types';
import { Phone, MapPin, MessageSquare, Printer, X } from 'lucide-react';
import { PillButton } from '@/components/ui/PillButton';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus, fetchOrders } = useStore();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = orders.filter((order) => {
    if (filterStatus === 'all') return true;
    return order.status === filterStatus;
  });

  const statusOptions: { value: Order['status']; label: string }[] = [
    { value: 'pending', label: 'Yangi' },
    { value: 'confirmed', label: 'Tasdiqlandi' },
    { value: 'shipped', label: 'Yo‘lda' },
    { value: 'delivered', label: 'Yetkazildi' },
    { value: 'cancelled', label: 'Bekor qilindi' },
  ];

  const statusBadges: Record<string, { label: string; class: string }> = {
    pending: { label: 'Yangi', class: 'border border-[#0D1216] text-[#0D1216]' },
    confirmed: { label: 'Tasdiqlandi', class: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    shipped: { label: 'Yo‘lda', class: 'bg-blue-50 text-blue-700 border border-blue-200' },
    delivered: { label: 'Yetkazildi', class: 'bg-[#0D1216] text-white' },
    cancelled: { label: 'Bekor qilindi', class: 'bg-rose-50 text-[#B42318] border border-rose-200' },
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E3E1]">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
            Buyurtmalar Boshqaruvi
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium text-[#0D1216]">
            Buyurtmalar Ro‘yxati ({filteredOrders.length})
          </h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filterStatus === st
                  ? 'bg-[#0D1216] text-white'
                  : 'bg-[#EDEEE9] text-[#0D1216] hover:bg-[#E2E3DD]'
              }`}
            >
              {st === 'all'
                ? 'Barchasi'
                : statusBadges[st]?.label || st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List Cards */}
      {filteredOrders.length === 0 ? (
        <div className="py-24 text-center bg-[#FFFFFD] border border-[#E4E3E1]">
          <h3 className="text-base font-semibold text-[#0D1216] mb-1">
            Ushbu toifada buyurtmalar topilmadi
          </h3>
          <p className="text-xs text-[#6B6B66]">
            Boshqa holat filtrini tanlang.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const badge = statusBadges[order.status] || statusBadges.pending;
            return (
              <div
                key={order.id}
                className="bg-[#FFFFFD] border border-[#E4E3E1] p-5 sm:p-6 space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4E3E1]">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-bold text-[#0D1216]">
                        {order.id}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${badge.class}`}>
                        {badge.label}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase ${
                        order.paymentStatus === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-[#EDEEE9] text-[#6B6B66]'
                      }`}>
                        {order.paymentMethod?.toUpperCase() || 'NAQD'} • {order.paymentStatus === 'paid' ? 'To‘landi' : 'To‘lanmagan'}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#6B6B66] mt-1 block">
                      {new Date(order.createdAt).toLocaleString('uz-UZ', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  {/* Status Changer Select & Print Invoice */}
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setInvoiceOrder(order)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#CFCDC8] bg-white text-xs font-medium text-[#0D1216] hover:border-[#0D1216] transition-colors cursor-pointer"
                    >
                      <Printer size={13} />
                      <span>Chek / Invoys</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#6B6B66]">Holat:</span>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as Order['status'])
                        }
                        className="bg-white border border-[#CFCDC8] rounded-full px-3 py-1.5 text-xs font-semibold text-[#0D1216] outline-none cursor-pointer focus:border-[#0D1216]"
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Customer and Order items row */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Customer info: 5 cols */}
                  <div className="md:col-span-5 space-y-2.5 text-xs text-[#0D1216] border-b md:border-b-0 md:border-r border-[#E4E3E1] pb-4 md:pb-0 md:pr-6">
                    <div className="font-semibold text-sm">
                      {order.customerName}
                    </div>
                    <div className="flex items-center gap-2 text-[#6B6B66]">
                      <Phone size={14} className="shrink-0 text-[#0D1216]" />
                      <a href={`tel:${order.customerPhone}`} className="hover:underline text-[#0D1216] font-medium">
                        {order.customerPhone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-[#6B6B66]">
                      <MapPin size={14} className="shrink-0 mt-0.5 text-[#0D1216]" />
                      <span>{order.deliveryAddress}</span>
                    </div>
                    {order.notes && (
                      <div className="flex items-start gap-2 text-[#6B6B66] bg-[#F9F8F6] p-2.5 rounded-lg border border-[#E4E3E1]">
                        <MessageSquare size={14} className="shrink-0 mt-0.5" />
                        <span className="italic">"{order.notes}"</span>
                      </div>
                    )}
                  </div>

                  {/* Items breakdown: 7 cols */}
                  <div className="md:col-span-7 flex flex-col justify-between">
                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-4 text-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.product.images[0]}
                              alt=""
                              className="w-10 h-13 object-cover bg-[#EDEEE9]"
                            />
                            <div>
                              <span className="font-medium text-[#0D1216] block">
                                {item.product.title}
                              </span>
                              <span className="text-[11px] text-[#6B6B66]">
                                O‘lcham: {item.selectedSize} • Rang: {item.selectedColor} • {item.quantity} dona
                              </span>
                            </div>
                          </div>
                          <span className="font-semibold text-[#0D1216] tabular-nums whitespace-nowrap">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#E4E3E1] flex items-center justify-between text-sm">
                      <span className="font-medium uppercase tracking-wider text-[#6B6B66] text-xs">
                        Jami to‘lov:
                      </span>
                      <span className="font-bold text-base text-[#0D1216] tabular-nums">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PRINTABLE INVOICE / RECEIPT MODAL */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 print:p-0 print:static">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs print:hidden"
            onClick={() => setInvoiceOrder(null)}
          />

          <div className="modal-enter relative z-10 bg-white w-full max-w-lg border border-[#E4E3E1] p-8 shadow-2xl print:shadow-none print:border-0 print:max-w-full">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-6 print:hidden">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6B66]">
                Do‘kon Cheki / Invoys
              </span>
              <button
                onClick={() => setInvoiceOrder(null)}
                className="p-1 text-[#6B6B66] hover:text-[#0D1216] rounded-full cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Printable Invoice Body */}
            <div id="printable-invoice" className="space-y-6 text-xs text-[#0D1216]">
              <div className="flex justify-between items-start border-b border-[#E4E3E1] pb-5">
                <div>
                  <span className="text-lg font-bold tracking-[0.2em] uppercase block">
                    ADHAM ATELIER
                  </span>
                  <span className="text-[11px] text-[#6B6B66]">
                    Toshkent sh., Mirzo Ulug‘bek tumani • +998 90 123 45 67
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-sm block">{invoiceOrder.id}</span>
                  <span className="text-[11px] text-[#6B6B66]">
                    {new Date(invoiceOrder.createdAt).toLocaleDateString('uz-UZ')}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div><span className="text-[#6B6B66]">Mijoz:</span> <strong>{invoiceOrder.customerName}</strong></div>
                <div><span className="text-[#6B6B66]">Telefon:</span> {invoiceOrder.customerPhone}</div>
                <div><span className="text-[#6B6B66]">Manzil:</span> {invoiceOrder.deliveryAddress}</div>
                <div>
                  <span className="text-[#6B6B66]">To‘lov:</span>{' '}
                  {invoiceOrder.paymentMethod?.toUpperCase() || 'NAQD'} (
                  {invoiceOrder.paymentStatus === 'paid' ? 'To‘langan' : 'Kuryerga to‘lanadi'})
                </div>
              </div>

              <table className="w-full text-left border-collapse border-t border-b border-[#E4E3E1]">
                <thead>
                  <tr className="border-b border-[#E4E3E1] text-[10px] uppercase tracking-wider text-[#6B6B66]">
                    <th className="py-2">Mahsulot</th>
                    <th className="py-2">Soni</th>
                    <th className="py-2 text-right">Summa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F5]">
                  {invoiceOrder.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 pr-2">
                        <div className="font-medium">{item.product.title}</div>
                        <div className="text-[10px] text-[#6B6B66]">
                          {item.selectedSize} / {item.selectedColor}
                        </div>
                      </td>
                      <td className="py-2.5">{item.quantity}</td>
                      <td className="py-2.5 text-right font-medium tabular-nums">
                        {formatPrice(item.product.price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-between items-center text-sm font-bold pt-2">
                <span>JAMI TO‘LOV:</span>
                <span className="text-base tabular-nums">{formatPrice(invoiceOrder.totalAmount)}</span>
              </div>

              <p className="text-[10px] text-center text-[#6B6B66] pt-4 border-t border-[#E4E3E1]">
                Xaridingiz uchun rahmat! 14 kun ichida kiyimni almashtirish kafolati mavjud.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E4E3E1] flex justify-end gap-3 print:hidden">
              <PillButton variant="outline" size="md" onClick={() => setInvoiceOrder(null)}>
                Yopish
              </PillButton>
              <PillButton variant="primary" size="md" onClick={() => window.print()}>
                <Printer size={14} className="mr-1.5" />
                Chop etish (PDF)
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
