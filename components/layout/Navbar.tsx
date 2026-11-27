'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ShoppingBag, Heart, Menu, X, ArrowUpRight, Shield, User, Search, ChevronDown } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { SearchModal } from '@/components/layout/SearchModal';
import { TRANSLATIONS, Locale, Currency } from '@/lib/i18n';

interface NavLinkItem {
  label: string;
  href: string;
}

function DesktopNavLinks({
  navLinks,
  categoryLinks,
  categoriesLabel,
  pathname,
}: {
  navLinks: NavLinkItem[];
  categoryLinks: NavLinkItem[];
  categoriesLabel: string;
  pathname: string;
}) {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  const filter = searchParams.get('filter');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentUrl =
    pathname === '/shop'
      ? category
        ? `/shop?category=${category}`
        : filter === 'new'
        ? '/shop?filter=new'
        : '/shop'
      : pathname;

  const isCategoryActive = Boolean(category);

  return (
    <nav className="hidden lg:flex items-center gap-6 xl:gap-8 mx-6">
      {/* First link: Barcha kiyimlar */}
      {navLinks.slice(0, 1).map((link) => {
        const isActive = currentUrl === link.href;
        return (
          <Link
            key={link.label}
            href={link.href}
            className={`anim-link text-[11px] uppercase tracking-[0.12em] whitespace-nowrap font-medium transition-colors hover:text-black py-1 ${
              isActive ? 'text-black border-b-2 border-black' : 'text-[#6E6E73]'
            }`}
          >
            {link.label}
          </Link>
        );
      })}

      {/* Kategoriyalar Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setIsDropdownOpen(true)}
        onMouseLeave={() => setIsDropdownOpen(false)}
      >
        <button
          type="button"
          onClick={() => setIsDropdownOpen((prev) => !prev)}
          className={`flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] whitespace-nowrap font-medium transition-colors hover:text-black py-1 cursor-pointer ${
            isCategoryActive ? 'text-black border-b-2 border-black' : 'text-[#6E6E73]'
          }`}
        >
          <span>{categoriesLabel}</span>
          <ChevronDown
            size={13}
            className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {isDropdownOpen && (
          <div className="absolute left-0 top-full pt-2 z-50">
            <div className="w-52 bg-[#FFFFFD] border border-[#E4E3E1] shadow-xl py-2">
              {categoryLinks.map((cat) => {
                const isCatActive = currentUrl === cat.href;
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setIsDropdownOpen(false)}
                    className={`flex items-center justify-between px-4 py-2.5 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      isCatActive
                        ? 'bg-[#0D1216] text-white font-semibold'
                        : 'text-[#0D1216] hover:bg-[#F5F5F3]'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <ArrowUpRight size={12} className="opacity-50" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Remaining primary links */}
      {navLinks.slice(1).map((link) => {
        const isActive = currentUrl === link.href;
        return (
          <Link
            key={link.label}
            href={link.href}
            className={`anim-link text-[11px] uppercase tracking-[0.12em] whitespace-nowrap font-medium transition-colors hover:text-black py-1 ${
              isActive ? 'text-black border-b-2 border-black' : 'text-[#6E6E73]'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { openCart, getCartCount, wishlist, logoutAdmin, locale, currency, setLocale, setCurrency } = useStore();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!pathname.startsWith('/admin')) {
      logoutAdmin();
    }
  }, [pathname, logoutAdmin]);

  const cartCount = mounted ? getCartCount() : 0;
  const wishlistCount = mounted ? wishlist.length : 0;
  const activeLocale: Locale = mounted ? locale : 'uz';
  const activeCurrency: Currency = mounted ? currency : 'UZS';
  const t = TRANSLATIONS[activeLocale].nav;

  const primaryDesktopLinks: NavLinkItem[] = [
    { label: t.all, href: '/shop' },
    { label: t.jackets, href: '/shop?category=jackets' },
    { label: t.trousers, href: '/shop?category=trousers' },
    { label: t.new, href: '/shop?filter=new' },
  ];

  const categoryLinks: NavLinkItem[] = [
    { label: t.jackets, href: '/shop?category=jackets' },
    { label: t.coats, href: '/shop?category=coats' },
    { label: t.trousers, href: '/shop?category=trousers' },
    { label: t.knitwear, href: '/shop?category=knitwear' },
    { label: t.shirts, href: '/shop?category=shirts' },
    { label: t.tshirts, href: '/shop?category=t-shirts' },
    { label: t.footwear, href: '/shop?category=footwear' },
  ];

  const categoriesLabel =
    activeLocale === 'ru'
      ? 'Категории'
      : activeLocale === 'en'
      ? 'Categories'
      : 'Kategoriyalar';

  const navLinks = [
    { label: t.all, href: '/shop' },
    ...categoryLinks,
    { label: t.new, href: '/shop?filter=new' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] header-anim">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 header-inner">
        {/* Left: Mobile hamburger & Brand Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
            aria-label="Menyu"
          >
            <Menu size={20} />
          </button>

          <Link href="/" className="flex items-center tracking-[0.2em] group">
            <span className="text-xl sm:text-2xl font-bold uppercase text-[#0B0D12] group-hover:opacity-80 transition-opacity">
              ADHAM
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] tracking-[0.25em] text-[#6E6E73] uppercase border-l border-[#E5E5E5] pl-2">
              Atelier
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <Suspense
          fallback={
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 mx-6">
              {primaryDesktopLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="anim-link text-[11px] uppercase tracking-[0.12em] whitespace-nowrap font-medium transition-colors hover:text-black py-1 text-[#6E6E73]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          }
        >
          <DesktopNavLinks
            navLinks={primaryDesktopLinks}
            categoryLinks={categoryLinks}
            categoriesLabel={categoriesLabel}
            pathname={pathname}
          />
        </Suspense>

        {/* Right: Actions (Lang/Currency, Search, Admin, Account, Wishlist & Cart) */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {/* Desktop Lang & Currency */}
          <div className="hidden xl:flex items-center gap-1 mr-2 border-r border-[#E5E5E5] pr-3">
            <select
              value={activeLocale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              aria-label="Til"
              className="bg-transparent text-[11px] font-semibold uppercase text-[#6E6E73] hover:text-[#0B0D12] outline-none cursor-pointer"
            >
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>
            <span className="text-[#E5E5E5]">/</span>
            <select
              value={activeCurrency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Valyuta"
              className="bg-transparent text-[11px] font-semibold uppercase text-[#6E6E73] hover:text-[#0B0D12] outline-none cursor-pointer"
            >
              <option value="UZS">UZS</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
            title="Qidiruv (Ctrl+K)"
            aria-label="Qidiruv"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>

          <Link
            href="/admin"
            className="p-2 text-[#6E6E73] hover:text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors"
            title="Admin Boshqaruv Paneli"
          >
            <Shield size={18} strokeWidth={1.5} />
          </Link>

          <Link
            href="/account"
            className="p-2 text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors"
            title="Shaxsiy Kabinet"
          >
            <User size={18} strokeWidth={1.5} />
          </Link>

          <Link
            href="/wishlist"
            className="relative p-2 text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors"
            title="Sevimlilar"
          >
            <Heart size={18} strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-[#E11D48] text-white text-[8px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="relative p-2 text-[#0B0D12] hover:bg-[#F5F5F5] rounded-full transition-colors cursor-pointer"
            title="Savatcha"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="badge-pop absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-[#0B0D12] text-white text-[8px] font-bold flex items-center justify-center"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5]">
                <span className="text-xl font-bold tracking-[0.2em] uppercase text-[#0B0D12]">
                  ADHAM
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#6E6E73] hover:text-black rounded-full hover:bg-[#F5F5F5]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col py-6 space-y-4">
                {navLinks.map((link, idx) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{ '--i': idx } as React.CSSProperties}
                    className="mobile-nav-item text-sm font-medium tracking-wider uppercase text-[#0B0D12] hover:text-[#6B6B66] py-2 flex items-center justify-between border-b border-[#F5F5F5]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} className="text-[#A1A1AA]" />
                  </Link>
                ))}
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ '--i': navLinks.length } as React.CSSProperties}
                  className="mobile-nav-item text-sm font-semibold tracking-wider uppercase text-[#0B0D12] hover:text-[#6B6B66] py-2 flex items-center justify-between border-b border-[#F5F5F5]"
                >
                  <span>Admin Boshqaruv Paneli</span>
                  <Shield size={16} className="text-[#A1A1AA]" />
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5E5E5] text-xs text-[#6E6E73] space-y-2">
              <p>📍 Toshkent sh., Mirzo Ulug‘bek tumani</p>
              <p>📞 +998 (90) 123-45-67</p>
              <p className="pt-2 text-[11px] text-[#A1A1AA]">
                Dushanba - Yakshanba: 10:00 - 21:00
              </p>
            </div>
          </div>
        </div>
      )}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
};
