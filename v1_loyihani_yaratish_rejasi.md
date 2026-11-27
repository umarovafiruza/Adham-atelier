# V1 Yaratish Rejasi (Development Roadmap)

Bu reja loyihani noldan boshlab, birinchi to‘liq ishlaydigan versiya (V1 MVP) darajasigacha bosqichma-bosqich olib chiqish uchun tuzilgan. Har bir bosqich tugagach, ko‘zga ko‘rinadigan aniq natija bo‘ladi.

---

## Bosqich 0: Poydevor va Muhitni Sozlash (Setup) ✅
**Maqsad:** Loyiha skeletini yaratish va dizayn tokenlarini kodga ko‘chirish.

* [x] Loyihani yaratish (Next.js + Tailwind CSS + TypeScript).
* [x] Papkalar strukturasini tartiblash (`components/`, `app/`, `data/`, `store/`, `types/`).
* [x] Shriftlarni ulash (`Manrope` editorial sans-serif).
* [x] `dizayn-context.md` dagi ranglar va 1px chegara ranglarini CSS o‘zgaruvchilariga kiritish.
* [x] `lucide-react` ikonkalari kutubxonasini o‘rnatish.
* [x] Sinov uchun 8–10 ta sifatli erkaklar kiyimi rasmlari va `mockProducts.ts` faylini tayyorlash.

**Natija:** Ishga tushirilgan loyiha, to‘g‘ri sozlangan shriftlar va ranglar tizimi.

---

## Bosqich 1: Asosiy UI Komponentlar va Umumiy Layout ✅
**Maqsad:** Saytning barcha sahifalarida takrorlanadigan qismlarni yig‘ish.

* [x] **Top Marquee Bar:** Qora fonda uzluksiz yuruvchi e’lonlar tasmasi.
* [x] **Header (Navbar):** Minimal logo, navigatsiya menyusi, o‘ng tarafda Wishlist, Cart (son ko‘rsatkichi bilan) va Admin ikonkalari. Mobil uchun menyu (Hamburger drawer).
* [x] **Asosiy UI elementlar (Primitives):**
  * `PillButton` (Primary qora, Secondary chip va Outline).
  * `Accordion` (`+` / `−` belgili ochilib-yopiladigan blok).
  * `SizeSelector` va `ColorSwatch` komponentlari.
* [x] **Footer:** Minimalist, 1px chiziqlar bilan bo‘lingan ustunlar (Katalog, Xizmat, Aloqa).
* [x] **Dizayn tizimi Style Guide sahifasi (`/styleguide.html`).**

**Natija:** Har qanday sahifani tez yig‘ish uchun tayyor dizayn tizimi komponentlari.

---

## Bosqich 2: Flagship Sahifa — Mahsulot Sahifasi (PDP) ✅
**Maqsad:** Aynan referensdagi 3 ustunli mahsulot sahifasini pikselma-piksel aniqlikda yasash.

* [x] 3 ustunli desktop layout (`1px` vertikal ajratuvchi chiziqlar bilan).
* [x] Chap ustun: Breadcrumbs, Sarlavha, Narx (bir xil o‘lchamda) va pastki qismda 3 ta Akkordeon (`Product Info`, `Details`, `Delivery & Returns`).
* [x] Markaziy ustun: Katta sifatli rasm va galereya.
* [x] O‘ng ustun: O‘lcham tanlash (faol holat bilan), "Size Guide" modal oynasi, Rang tanlash (swatches), Sevimlilar va "Savatga qo‘shish" (Add to Cart) tugmalari.
* [x] Mobil versiyaga to‘liq moslashtirish (Responsive PDP).

**Natija:** Referens darajasidagi mukammal ishlaydigan Mahsulot sahifasi (`/product/[slug]`).

---

## Bosqich 3: Bosh Sahifa (Home) va Katalog (Shop) ✅
**Maqsad:** Xaridor mahsulotlarni qidirishi va ko‘rib chiqishi uchun sahifalarni qurish.

* [x] **ProductCard komponenti:** 1px chiziqli katak, `3:4` rasm, pastda kiyim nomi va narxi. Hover qilinganda ikkinchi rasm ko‘rinishi.
* [x] **Bosh sahifa (`/`):**
  * Minimalist Editorial Hero banner.
  * "New Arrivals" (4 ustunli setka).
  * Toifalar bo‘yicha blok (Jackets, Trousers, Knitwear, Shirts).
  * Atelier brend falsafasi iqtibosi.
* [x] **Katalog sahifasi (`/shop`):**
  * Kategoriya tabletkalari (tabs) bo‘yicha filtrlash.
  * Saralash (Arzondan qimmatga, Qimmatdan arzonga, Tavsiya etilgan).

**Natija:** Bosh sahifadan katalogga, katalogdan mahsulot sahifasiga erkin o‘tib yurish imkoniyati.

---

## Bosqich 4: Savatcha, Sevimlilar va Checkout Oqimi ✅
**Maqsad:** Xarid qilish jarayonini (interaktiv logikani) to‘liq ishga tushirish.

* [x] **Global State (Zustand):** Savatcha (`cart`), Sevimlilar (`wishlist`) va Buyurtmalar (`orders`) holatini boshqarish hamda `localStorage` da avtomatik saqlash.
* [x] **Cart Drawer:** O‘ng tarafdan silliq ochiluvchi slide-over panel. Mahsulot sonini `+`/`-` qilish, o‘chirish, jami summani hisoblash.
* [x] **Wishlist sahifasi (`/wishlist`):** Yoqtirilgan mahsulotlar ro‘yxati va xaridga tez o‘tish.
* [x] **Checkout sahifasi (`/checkout`):** Ism, telefon, yetkazib berish manzili formasi + validatsiya + buyurtma muvaffaqiyatli qabul qilinganligi haqida "Thank You" xabari.

**Natija:** Frontend qismi 100% ishlaydigan, real do‘kondek xarid qilish mumkin bo‘lgan oqim.

---

## Bosqich 5: Boshqaruv Paneli (Admin Panel MVP) ✅
**Maqsad:** Buyurtmalarni qabul qilish va mahsulotlarni boshqarish tizimini ishga tushirish.

* [x] **Admin Autentifikatsiya (`/admin/login`):** Himoyalangan login tizimi (`admin2026`).
* [x] **Admin Dashboard (`/admin`):** Jami savdo summasi, kutilayotgan buyurtmalar soni, ombor statistikasi va oxirgi tushgan buyurtmalar jadvali.
* [x] **Admin — Buyurtmalar (`/admin/orders`):** Checkout’dan kelgan buyurtmalarni ko‘rish, mijoz ma’lumotlari, kiyimlar tarkibi va holatini (`Yangi` -> `Tasdiqlandi` -> `Yo‘lda` -> `Yetkazildi`) o‘zgartirish.
* [x] **Admin — Mahsulotlar (`/admin/products`):** Yangi mahsulot qo‘shish modali (nomi, narxi, rasm URL, o‘lcham va ranglar), o‘chirish va do‘konda ko‘rish.
* [x] Do‘kon va Admin paneli o‘rtasida real-vaqtda sinxronizatsiya.

**Natija:** To‘liq ishlaydigan onlayn do‘kon va uning boshqaruv paneli!

---

## Bosqich 6: Sayqallash, Tekshirish (QA) va Ishga Tushirish (Deploy) ✅
**Maqsad:** Saytni professional darajada yakunlash va internetga chiqarish.

* [x] Barcha sahifalarni mobil, planshet va desktop ekranlarda tekshirish.
* [x] Rasmlarni optimizatsiya qilish (`next/image` va responsive sizing).
* [x] Loading holatlari (`loading.tsx`), 404 (`not-found.tsx`), Error boundary (`error.tsx`) va bo‘sh holatlar dizayni.
* [x] SEO meta teglarini to‘liq yozish (Title, Description, OpenGraph, Viewport, ThemeColor, dinamik PDP metadata).
* [x] Loyihani Vercel va Git ga deploy qilish bo‘yicha to‘liq qo‘llanma tayyorlash.

**Natija:** Internetda jonli ishlab turishga, portfolioga qo‘yishga va real biznes uchun ishlatishga 100% tayyor V1 onlayn do‘kon!
