'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Eye, Sparkles } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { Locale } from '@/lib/i18n';
import { PillButton } from '@/components/ui/PillButton';
import { QuickViewModal } from '@/components/product/QuickViewModal';

interface LookbookSectionProps {
  products: Product[];
  locale: Locale;
}

interface LookItem {
  id: string;
  num: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  note: Record<Locale, string>;
  image: string;
  categories: string[];
}

const LOOKS: LookItem[] = [
  {
    id: 'look-1',
    num: '01',
    tag: {
      uz: 'Qishki Monolit',
      ru: 'Зимний Монолит',
      en: 'Winter Monolith',
    },
    title: {
      uz: 'Toshkent ko‘chalari uchun funksional siluet',
      ru: 'Функциональный силуэт для города',
      en: 'Functional silhouette for the city',
    },
    note: {
      uz: 'Suv o‘tkazmaydigan texnik kurtka va keng bichimli klassik shimlar uyg‘unligi — sovuq kunlarda ham yengil va qat’iy ko‘rinish.',
      ru: 'Сочетание технологичной куртки и свободных брюк — строгий и лёгкий образ для прохладной погоды.',
      en: 'Technical weather-resistant outerwear paired with relaxed tailored trousers for effortless cold-weather presence.',
    },
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop',
    categories: ['jackets', 'trousers'],
  },
  {
    id: 'look-2',
    num: '02',
    tag: {
      uz: 'Shahar Klassikasi',
      ru: 'Городская Классика',
      en: 'Urban Tailoring',
    },
    title: {
      uz: 'Italiya juni va mukammal proporsiyalar',
      ru: 'Итальянская шерсть и идеальные пропорции',
      en: 'Italian wool and architectural drape',
    },
    note: {
      uz: 'Ikki bortli kashmir palto va tabiiy paxtadan tikilgan ko‘ylak — ish uchrashuvlari va kechki tadbirlar uchun.',
      ru: 'Двубортное пальто из кашемира и рубашка из египетского хлопка — для деловых встреч и вечерних выходов.',
      en: 'Double-breasted wool-cashmere overcoat layered over crisp long-staple cotton shirting.',
    },
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    categories: ['coats', 'shirts'],
  },
  {
    id: 'look-3',
    num: '03',
    tag: {
      uz: 'Minimalist Atelye',
      ru: 'Минимализм Ателье',
      en: 'Studio Minimal',
    },
    title: {
      uz: 'Yumshoq trikotaj va sof geometriya',
      ru: 'Мягкий трикотаж и чистая геометрия',
      en: 'Fine knitwear and clean geometry',
    },
    note: {
      uz: 'Kundalik qulaylik va atelye aniqligi: nafas oluvchi trikotaj sviter hamda to‘g‘ri bichimli shim.',
      ru: 'Повседневный комфорт и точность кроя: дышащий трикотаж и прямые брюки.',
      en: 'Everyday studio ease combining breathable fine-gauge knitwear with structured trousers.',
    },
    image:
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&auto=format&fit=crop',
    categories: ['knitwear', 'trousers'],
  },
];

export const LookbookSection: React.FC<LookbookSectionProps> = ({
  products,
  locale,
}) => {
  const { currency } = useStore();
  const [activeLookIdx, setActiveLookIdx] = useState(0);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    initialColor?: string;
  } | null>(null);
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, number>>({});

  const activeLook = LOOKS[activeLookIdx];

  // Pick up to 3 products matching the look's categories, with clean fallback
  const matchedProducts: Product[] = [];
  for (const cat of activeLook.categories) {
    const found = products.find(
      (p) =>
        p.categoryId.toLowerCase() === cat.toLowerCase() &&
        !matchedProducts.some((m) => m.id === p.id)
    );
    if (found) matchedProducts.push(found);
  }
  if (matchedProducts.length < 2) {
    for (const p of products) {
      if (!matchedProducts.some((m) => m.id === p.id)) {
        matchedProducts.push(p);
      }
      if (matchedProducts.length >= 2) break;
    }
  }

  const lookTotal = matchedProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header & Tabs */}
      <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E4E3E1] mb-8">
        <div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold flex items-center gap-1.5 mb-1">
            <Sparkles size={12} />
            {locale === 'ru'
              ? 'Кураторский Lookbook • 2026'
              : locale === 'en'
              ? 'Curated Lookbook • 2026'
              : 'Kuratorlik Lookbook • 2026'}
          </span>
          <h2 className="text-xl sm:text-2xl font-medium text-[#0D1216]">
            {locale === 'ru'
              ? 'Готовые образы от Ателье'
              : locale === 'en'
              ? 'Shop the Atelier Look'
              : 'Tayyor obrazlar — Shop the Look'}
          </h2>
        </div>

        {/* Look switcher tabs */}
        <div className="flex flex-wrap gap-2">
          {LOOKS.map((look, idx) => {
            const isActive = idx === activeLookIdx;
            return (
              <button
                key={look.id}
                type="button"
                onClick={() => setActiveLookIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#0D1216] text-[#F9F8F6] border-[#0D1216]'
                    : 'bg-white text-[#6B6B66] border-[#E4E3E1] hover:border-[#0D1216] hover:text-[#0D1216]'
                }`}
              >
                <span className="font-mono mr-1.5 opacity-70">{look.num}</span>
                {look.tag[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lookbook Split Card */}
      <div className="reveal grid grid-cols-1 lg:grid-cols-12 border border-[#E4E3E1] bg-[#FFFFFD]">
        {/* Left: Editorial Look Portrait */}
        <div className="lg:col-span-6 relative aspect-[4/5] lg:aspect-auto lg:min-h-[520px] bg-[#0D1216] overflow-hidden">
          <img
            key={activeLook.image}
            src={activeLook.image}
            alt={activeLook.tag[locale]}
            className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 inset-x-6 sm:bottom-8 sm:inset-x-8 text-white space-y-2">
            <span className="inline-block text-[10px] font-mono uppercase tracking-[0.25em] bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
              LOOK {activeLook.num} / {activeLook.tag[locale]}
            </span>
            <h3 className="text-xl sm:text-2xl font-medium leading-snug">
              {activeLook.title[locale]}
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed max-w-md">
              {activeLook.note[locale]}
            </p>
          </div>
        </div>

        {/* Right: Garments in this Look */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E3E1] mb-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6B66]">
                {locale === 'ru'
                  ? 'Вещи в этом образе'
                  : locale === 'en'
                  ? 'Garments in this look'
                  : 'Ushbu obrazdagi kiyimlar'}
              </span>
              <span className="text-xs font-mono text-[#0D1216]">
                {matchedProducts.length}{' '}
                {locale === 'ru' ? 'поз.' : locale === 'en' ? 'items' : 'ta mahsulot'}
              </span>
            </div>

            <div className="space-y-4">
              {matchedProducts.map((prod) => {
                const colorIdx = selectedColorMap[prod.id] ?? 0;
                const displayImg =
                  prod.images.length > 0
                    ? prod.images[colorIdx % prod.images.length]
                    : prod.images[0];
                const activeColorName = prod.availableColors[colorIdx]?.name;

                return (
                  <div
                    key={prod.id}
                    className="group flex items-center gap-4 p-3 border border-[#E4E3E1] bg-white hover:border-[#0D1216] transition-colors"
                  >
                    <Link
                      href={`/product/${prod.slug}`}
                      className="w-20 h-24 bg-[#EDEEE9] overflow-hidden shrink-0 block"
                    >
                      <img
                        src={displayImg}
                        alt={prod.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase tracking-widest text-[#6B6B66] block">
                        {prod.categoryName}
                      </span>
                      <Link href={`/product/${prod.slug}`}>
                        <h4 className="text-sm font-medium text-[#0D1216] truncate group-hover:underline underline-offset-4">
                          {prod.title}
                        </h4>
                      </Link>
                      <p className="text-xs font-semibold text-[#0D1216] mt-1 tabular-nums">
                        {formatPrice(prod.price, currency)}
                      </p>
                      <div className="flex items-center gap-1.5 mt-2">
                        {prod.availableColors.slice(0, 4).map((c, idx) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() =>
                              setSelectedColorMap((prev) => ({ ...prev, [prod.id]: idx }))
                            }
                            className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${
                              idx === colorIdx
                                ? 'ring-1 ring-offset-1 ring-[#0D1216] scale-110 border-black/30'
                                : 'border-black/15 hover:scale-110'
                            }`}
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                            aria-label={`Rang: ${c.name}`}
                          />
                        ))}
                        <span className="text-[10px] text-[#6B6B66] ml-1">
                          {prod.availableSizes.join(' · ')}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setQuickViewState({ product: prod, initialColor: activeColorName })
                        }
                        className="px-3 py-2 rounded-full bg-[#0D1216] text-white text-[10px] font-semibold uppercase tracking-wider hover:bg-black transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye size={12} />
                        <span className="hidden sm:inline">
                          {locale === 'ru'
                            ? 'Выбрать'
                            : locale === 'en'
                            ? 'Quick Add'
                            : 'Tanlash'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Look Total & CTA */}
          <div className="mt-8 pt-6 border-t border-[#E4E3E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B66] block">
                {locale === 'ru'
                  ? 'Стоимость полного образа'
                  : locale === 'en'
                  ? 'Complete look total'
                  : 'To‘liq obraz narxi'}
              </span>
              <span className="text-lg font-semibold text-[#0D1216] tabular-nums">
                {formatPrice(lookTotal, currency)}
              </span>
            </div>
            <Link href="/shop">
              <PillButton variant="outline" size="md">
                <span>
                  {locale === 'ru'
                    ? 'Смотреть весь каталог'
                    : locale === 'en'
                    ? 'Explore Full Catalog'
                    : 'Barcha kolleksiyani ko‘rish'}
                </span>
                <ArrowRight size={14} className="ml-2" />
              </PillButton>
            </Link>
          </div>
        </div>
      </div>

      <QuickViewModal
        product={quickViewState?.product ?? null}
        isOpen={Boolean(quickViewState)}
        onClose={() => setQuickViewState(null)}
        initialColor={quickViewState?.initialColor}
      />
    </section>
  );
};
