'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Bot,
} from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdminLoggedIn, logoutAdmin, orders, fetchOrders } = useStore();
  const [mounted, setMounted] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    if (mounted && !isAdminLoggedIn && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [mounted, isAdminLoggedIn, pathname, router]);

  if (!mounted) return null;

  // If on login page, don't show admin sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;

  const navItems = [
    {
      label: 'Boshqaruv (Dashboard)',
      href: '/admin',
      icon: LayoutDashboard,
    },
    {
      label: 'Buyurtmalar',
      href: '/admin/orders',
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    {
      label: 'Mahsulotlar',
      href: '/admin/products',
      icon: Package,
    },
    {
      label: 'Telegram Bot',
      href: '/admin/settings',
      icon: Bot,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex flex-col md:flex-row">
      {/* Mobile top bar */}
      <div className="md:hidden h-14 bg-[#FFFFFD] border-b border-[#E4E3E1] px-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0D1216]">
          ADHAM · ADMIN
        </span>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-1.5 text-[#0D1216]"
        >
          {mobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar: 240px */}
      <aside
        className={`fixed md:sticky top-0 z-40 inset-y-0 left-0 w-60 bg-[#FFFFFD] border-r border-[#E4E3E1] flex flex-col justify-between transition-transform duration-200 md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo title */}
          <div className="h-16 px-6 border-b border-[#E4E3E1] flex items-center">
            <Link href="/admin" className="tracking-[0.2em] uppercase font-bold text-sm text-[#0D1216]">
              ADHAM
              <span className="text-[10px] text-[#6B6B66] font-normal ml-2 tracking-normal">
                / boshqaruv
              </span>
            </Link>
          </div>

          {/* Nav list */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0D1216] text-[#F9F8F6]'
                      : 'text-[#6B6B66] hover:bg-[#EDEEE9] hover:text-[#0D1216]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} strokeWidth={1.5} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white text-black'
                          : 'bg-[#0D1216] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom utility links */}
        <div className="p-3 border-t border-[#E4E3E1] space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#6B6B66] hover:bg-[#EDEEE9] hover:text-[#0D1216] transition-colors"
          >
            <ExternalLink size={15} strokeWidth={1.5} />
            <span>Do‘konni ochish</span>
          </Link>

          <button
            onClick={() => {
              logoutAdmin();
              router.push('/admin/login');
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#B42318] hover:bg-rose-50 transition-colors cursor-pointer text-left"
          >
            <LogOut size={15} strokeWidth={1.5} />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10 admin-enter">
        {children}
      </main>
    </div>
  );
}
