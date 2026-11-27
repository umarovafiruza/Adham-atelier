'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Truck, ShieldCheck, RefreshCw, Scissors } from 'lucide-react';
import { Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import { PillButton } from '@/components/ui/PillButton';
import { LookbookSection } from '@/components/home/LookbookSection';
import { useStore } from '@/store/useStore';
import { TRANSLATIONS, Locale } from '@/lib/i18n';

interface HomeViewProps {
  newArrivals: Product[];
  allProducts?: Product[];
}

export const HomeView: React.FC<HomeViewProps> = ({ newArrivals, allProducts = [] }) => {
  const { locale } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeLocale: Locale = mounted ? locale : 'uz';
  const t = TRANSLATIONS[activeLocale];

  const categories = [
    {
      title: activeLocale === 'ru' ? 'Куртки и Пальто' : activeLocale === 'en' ? 'Jackets & Coats' : 'Kurtkalar & Palto',
      subtitle: 'Outerwear',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop',
      href: '/shop?category=jackets',
    },
    {
      title: activeLocale === 'ru' ? 'Классические Брюки' : activeLocale === 'en' ? 'Tailored Trousers' : 'Klassik & Keng Shimlar',
      subtitle: 'Trousers',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
      href: '/shop?category=trousers',
    },
    {
      title: activeLocale === 'ru' ? 'Трикотаж и Свитеры' : activeLocale === 'en' ? 'Knitwear & Sweaters' : 'Trikotaj & Sviterlar',
      subtitle: 'Knitwear',
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
      href: '/shop?category=knitwear',
    },
    {
      title: activeLocale === 'ru' ? 'Премиум Рубашки' : activeLocale === 'en' ? 'Tailored Shirts' : 'Premium Ko‘ylaklar',
      subtitle: 'Shirts',
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
      href: '/shop?category=shirts',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[82vh] bg-[#0D1216] text-[#F9F8F6] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1920&auto=format&fit=crop"
            alt="Editorial menswear hero"
            className="hero-img-anim w-full h-full object-cover object-center opacity-45 filter grayscale brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1216] via-black/40 to-black/30" />
        </div>

        {/* Top Eyebrow Tag */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {t.hero.badge}
          </div>
        </div>

        {/* Center & Bottom Hero Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="max-w-3xl space-y-6 split hero-split">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[1.05]">
              <span className="line"><span style={{ '--i': 0 } as React.CSSProperties}>{t.hero.line1}</span></span>
              <span className="line"><span style={{ '--i': 1 } as React.CSSProperties} className="font-semibold text-white/90">{t.hero.line2}</span></span>
            </h1>
            <div className="hero-fade space-y-6">
              <p className="text-sm sm:text-base text-zinc-300 font-normal max-w-xl leading-relaxed">
                {t.hero.desc}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link href="/product/suilven-quilted-jacket">
                  <PillButton variant="light" size="lg">
                    <span>{t.hero.cta1}</span>
                    <ArrowRight size={16} className="ml-2" />
                  </PillButton>
                </Link>
                <Link href="/shop">
                  <PillButton variant="ghost-light" size="lg">
                    {t.hero.cta2}
                  </PillButton>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal flex items-center justify-between pb-6 border-b border-[#E4E3E1] mb-8">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
              {t.sections.collections}
            </span>
            <h2 className="text-xl sm:text-2xl font-medium text-[#0D1216]">
              {t.sections.chooseByCat}
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-wider font-semibold text-[#0D1216] hover:text-[#6B6B66] flex items-center gap-1 group"
          >
            <span>{t.sections.allLink}</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
          {categories.map((cat) => (
            <Link
              key={cat.subtitle}
              href={cat.href}
              className="reveal-img group relative aspect-[3/4] bg-[#EDEEE9] overflow-hidden border border-[#E4E3E1] block"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-5 inset-x-5 text-white flex items-end justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-300 block mb-0.5">
                    {cat.subtitle}
                  </span>
                  <h3 className="text-base font-semibold leading-snug">
                    {cat.title}
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal flex items-center justify-between pb-6 border-b border-[#E4E3E1] mb-8">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
              {t.sections.newArrivalsEyebrow}
            </span>
            <h2 className="text-xl sm:text-2xl font-medium text-[#0D1216]">
              {t.sections.newArrivalsTitle}
            </h2>
          </div>
          <Link
            href="/shop?filter=new"
            className="text-xs uppercase tracking-wider font-semibold text-[#0D1216] hover:text-[#6B6B66] flex items-center gap-1 group"
          >
            <span>{t.sections.allNewLink}</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
          {newArrivals.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE LOOKBOOK (SHOP THE LOOK) */}
      <LookbookSection
        products={allProducts.length > 0 ? allProducts : newArrivals}
        locale={activeLocale}
      />

      {/* 5. ATELIER GUARANTEES & CRAFTSMANSHIP PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E4E3E1] bg-[#FFFFFD] divide-y sm:divide-y-0 sm:divide-x divide-[#E4E3E1]"
          data-stagger
        >
          {[
            {
              icon: Truck,
              eyebrow: '24 SOAT',
              title:
                activeLocale === 'ru'
                  ? 'Быстрая доставка'
                  : activeLocale === 'en'
                  ? 'Express Delivery'
                  : 'Tezkor yetkazib berish',
              desc:
                activeLocale === 'ru'
                  ? 'Бесплатно по Ташкенту за 24 часа с примеркой'
                  : activeLocale === 'en'
                  ? 'Complimentary 24h courier across Tashkent'
                  : 'Toshkent bo‘ylab 24 soat ichida bepul va kiyib ko‘rish bilan',
            },
            {
              icon: Scissors,
              eyebrow: 'ATELIER FIT',
              title:
                activeLocale === 'ru'
                  ? 'Идеальная посадка'
                  : activeLocale === 'en'
                  ? 'Architectural Fit'
                  : 'Mukammal bichim',
              desc:
                activeLocale === 'ru'
                  ? 'Индивидуальная подгонка длины в нашем ателье'
                  : activeLocale === 'en'
                  ? 'Complimentary tailoring adjustments in our studio'
                  : 'Atelyemizda bo‘y va yeng uzunligini bepul moslab berish',
            },
            {
              icon: ShieldCheck,
              eyebrow: '100% TABIIY',
              title:
                activeLocale === 'ru'
                  ? 'Премиум ткани'
                  : activeLocale === 'en'
                  ? 'Heritage Fabrics'
                  : 'Sertifikatlangan mato',
              desc:
                activeLocale === 'ru'
                  ? 'Шерсть из Италии, египетский хлопок и японский деним'
                  : activeLocale === 'en'
                  ? 'Italian virgin wool, Egyptian cotton & Japanese denim'
                  : 'Italiya juni, Misr paxtasi va Yaponiya selvedge denimi',
            },
            {
              icon: RefreshCw,
              eyebrow: '14 KUN',
              title:
                activeLocale === 'ru'
                  ? 'Гарантия возврата'
                  : activeLocale === 'en'
                  ? '14-Day Returns'
                  : 'Oson almashtirish',
              desc:
                activeLocale === 'ru'
                  ? 'Обмен размера или возврат в течение 14 дней без вопросов'
                  : activeLocale === 'en'
                  ? 'Hassle-free size exchange or refund within 14 days'
                  : '14 kun ichida o‘lchamni almashtirish yoki qaytarish kafolati',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.eyebrow} className="p-6 sm:p-8 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold tracking-[0.2em] text-[#6B6B66]">
                    {item.eyebrow}
                  </span>
                  <Icon size={16} strokeWidth={1.5} className="text-[#0D1216]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0D1216]">{item.title}</h3>
                <p className="text-xs text-[#6B6B66] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. EDITORIAL STORYTELLING SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E4E3E1] mb-10">
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
              {t.sections.storyEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#0D1216]">
              {t.sections.storyTitle}
            </h2>
          </div>
          <p className="text-xs text-[#6B6B66] max-w-sm leading-relaxed">
            {t.sections.storySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border border-[#E4E3E1] bg-[#FFFFFD] divide-y lg:divide-y-0 lg:divide-x divide-[#E4E3E1]" data-stagger>
          {/* Story Chapter 01 */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[11px] font-mono font-semibold tracking-widest text-[#6B6B66] block">
                01 / SHAKL VA SILUET
              </span>
              <h3 className="text-lg font-medium text-[#0D1216] leading-snug">
                Ortiqcha bezaklarsiz sof geometriya
              </h3>
              <p className="text-xs text-[#6B6B66] leading-relaxed">
                Har bir kurtka va palto qat’iy 90° chiziqlar hamda mukammal yelka proporsiyalari asosida loyihalanadi. Kiyim tanada erkin turib, o‘z shaklini yo‘qotmaydi.
              </p>
            </div>
            <div className="reveal-img relative aspect-[4/3] bg-[#EDEEE9] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=900&auto=format&fit=crop"
                alt="Shakl va Siluet"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Story Chapter 02 */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[11px] font-mono font-semibold tracking-widest text-[#6B6B66] block">
                02 / TABIIY MATOLAR
              </span>
              <h3 className="text-lg font-medium text-[#0D1216] leading-snug">
                Vaqt sinovidan o‘tgan xomashyo
              </h3>
              <p className="text-xs text-[#6B6B66] leading-relaxed">
                Italiyaning sof virjin juni, Misr uzun tolali paxtasi va Yaponiya selvedge denimi. Matoning sifati birinchi teginishdayoq seziladi va yillar davomida xizmat qiladi.
              </p>
            </div>
            <div className="reveal-img relative aspect-[4/3] bg-[#EDEEE9] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=900&auto=format&fit=crop"
                alt="Tabiiy Matolar"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Story Chapter 03 */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[11px] font-mono font-semibold tracking-widest text-[#6B6B66] block">
                03 / TOSHKENT ATELYESI
              </span>
              <h3 className="text-lg font-medium text-[#0D1216] leading-snug">
                Cheklangan seriya va aniqlik
              </h3>
              <p className="text-xs text-[#6B6B66] leading-relaxed">
                Har bir model kichik partiyada ishlab chiqariladi va qo‘lda sifat nazoratidan o‘tadi. Sizning garderobingizdagi kiyimlar takrorlanmas va didli bo‘lishini ta’minlaymiz.
              </p>
            </div>
            <div className="reveal-img relative aspect-[4/3] bg-[#EDEEE9] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=900&auto=format&fit=crop"
                alt="Toshkent Atelyesi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
