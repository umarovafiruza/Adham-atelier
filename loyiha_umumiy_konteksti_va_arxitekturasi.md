# Loyiha Konteksti (Project Context)

## 1. Loyiha Haqida Umumiy Ma’lumot
* **Loyiha turi:** Erkaklar kiyimi onlayn do‘koni (E-commerce Web Application).
* **Pozitsionlashuv:** Zamonaviy, didli va sifatli erkaklar kiyimlari (Minimalist / Contemporary / Streetwear).
* **Asosiy maqsad:** Xaridorga qimmatbaho xalqaro brendlar darajasidagi vizual tajriba berish, ortiqcha chalg‘ituvchi elementlarsiz tez va qulay xarid qilish imkonini yaratish.
* **Dasturchi darajasi hisobga olingan yondashuv:** Loyiha o‘rganuvchi dasturchi tomonidan bosqichma-bosqich qurilishi uchun tushunarli arxitektura, zamonaviy va keng tarqalgan texnologiyalar hamda toza kod standartlariga asoslanadi.

---

## 2. Foydalanuvchi Rollari (User Roles)
1. **Mehmon (Guest):** Katalog va mahsulotlarni ko‘radi, filtrlaydi, savatchaga qo‘shadi, ro‘yxatdan o‘tmasdan ham buyurtma bera oladi (Guest Checkout).
2. **Ro‘yxatdan o‘tgan xaridor (Customer):** Shaxsiy kabinet, saqlangan sevimlilar (Wishlist), buyurtmalar tarixi, yetkazib berish manzillarini saqlash.
3. **Administrator (Admin):** Mahsulotlar qo‘shish/tahrirlash/o‘chirish (CRUD), ombordagi qoldiqni (o‘lchamlar bo‘yicha) boshqarish, kelgan buyurtmalarni ko‘rish va statusini o‘zgartirish.

---

## 3. Sayt Tuzilishi va Sahifalar Xaritasi (Sitemap)

### Xaridor qismi (Storefront)
1. **Bosh sahifa (`/`)**:
   * Editorial Hero sektsiyasi (katta rasm + minimal sarlavha + "Shop Now" pill tugma).
   * Yangi kolleksiya (New Arrivals) — 4 ustunli, 1px chiziqli grid.
   * Kategoriyalar bo‘yicha blok (Jackets, Trousers, Knitwear, Accessories).
   * Brend falsafasi / Lookbook sektsiyasi.
2. **Katalog sahifasi (`/category/[slug]` yoki `/shop`)**:
   * Minimalist filtr paneli (Kategoriya, O‘lcham, Rang, Narx oralig‘i) va saralash (Sort).
   * Mahsulotlar setkasi (hover qilganda kiyimning 2-rasmi ko‘rinishi).
3. **Mahsulot sahifasi — PDP (`/product/[slug]`)** *(Asosiy flagship sahifa)*:
   * Referensdagi 3 ustunli arxitektura.
   * Rasmlar galereyasi, o‘lcham/rang tanlash, Size Guide modal oynasi, akkordeon tavsiflar, o‘xshash mahsulotlar.
4. **Savatcha (Slide-over Cart Drawer)**:
   * Istalgan sahifadan ochiladi. Miqdorni o‘zgartirish, o‘chirish, jami summa, "Checkout" tugmasi.
5. **Buyurtma rasmiylashtirish (`/checkout`)**:
   * Minimalist 2 ustunli forma: Chapda kontakt va manzil ma’lumotlari, o‘ngda buyurtma xulosasi (Order Summary).
6. **Sevimlilar (`/wishlist`) va Shaxsiy kabinet (`/account`)**:
   * Saqlangan kiyimlar va buyurtmalar tarixi.
7. **Yordamchi sahifalar**:
   * Yetkazib berish va qaytarish (`/delivery`), Aloqa (`/contacts`).

### Boshqaruv paneli (Admin Panel — `/admin`)
* **Dashboard:** Umumiy statistika (bugungi buyurtmalar, jami mahsulotlar).
* **Mahsulotlar boshqaruvi (`/admin/products`):** Mahsulot yaratish (nomi, narxi, kategoriya, rasmlar, o‘lcham va rang variantlari).
* **Buyurtmalar (`/admin/orders`):** Xaridor ma’lumotlari va buyurtma holati (`Yangi`, `Tasdiqlangan`, `Yo‘lda`, `Yetkazildi`, `Bekor qilindi`).

---

## 4. Tavsiya Etilgan Texnologik Stek (Tech Stack)

O‘rganish uchun qulay, lekin real bozorda eng talabgir va ushbu dizaynni tez qurishga imkon beradigan stek:

* **Frontend Framework:** **Next.js (App Router)** yoki **React + Vite**. *(E-commerce uchun SEO va tezlik sabab Next.js eng yaxshi tanlov).*
* **Styling:** **Tailwind CSS** — 1px chiziqlar, grid tizimi va `rounded-full` tugmalarni juda tez va aniq yozish uchun ideal.
* **Til:** **TypeScript** (yoki o‘rganish bosqichida oddiy JavaScript bilan boshlab, keyin TS ga o‘tish mumkin).
* **Ikonkalar:** `lucide-react` (juda nozik, minimal va toza chiziqli ikonkalar).
* **State Management (Savatcha/Wishlist):** **Zustand** (Redux’dan ancha oson, kod hajmi kam) + `localStorage`.
* **Backend & Database (BaaS):** **Supabase** (PostgreSQL baza + Autentifikatsiya + Rasmlar uchun Storage bitta joyda va bepul rejasi bor).
* **Hosting / Deploy:** **Vercel**.

---

## 5. Ma’lumotlar Modeli (Core Data Schema)

Loyihadagi asosiy jadvallar/obyektlar tuzilishi:

```text
Product (Mahsulot)
├── id (UUID)
├── title (String) — masalan: "Suilven Quilted Jacket"
├── slug (String, unique)
├── price (Number)
├── currency (String) — "UZS" yoki "USD"
├── category_id (FK -> Category)
├── description (Text) — Product Info uchun
├── details (Text / JSON) — Material, parvarish qoidalari
├── images (Array of URLs)
└── is_active (Boolean)

ProductVariant (O‘lcham va Rang)
├── id (UUID)
├── product_id (FK -> Product)
├── size (String) — "XS", "S", "M", "L", "XL", "XXL"
├── color_name (String) — "Earth Brown", "Obsidian Black"
├── color_hex (String) — "#5C4033", "#0B0D12"
└── stock_count (Number)

Order (Buyurtma)
├── id (UUID)
├── user_id (Nullable FK -> User)
├── customer_name (String)
├── customer_phone (String)
├── delivery_address (Text)
├── total_amount (Number)
├── status (Enum: pending | confirmed | shipped | delivered | cancelled)
├── items (JSON / OrderItems jadvali)
└── created_at (Timestamp)
```

---

## 6. Funksional Chegaralar (V1 MVP vs V2)

* **V1 (Birinchi ishchi versiya):**
  * To‘liq dizayn tizimi va responsiv sahifalar (Home, Catalog, PDP, Cart, Checkout).
  * Mahsulotlarni kategoriya, o‘lcham va rang bo‘yicha filtrlash.
  * Savatcha va Sevimlilar (`localStorage` + DB).
  * Buyurtmani "Yetkazib berganda to‘lash" (Cash on Delivery) orqali rasmiylashtirish.
  * Oddiy va qulay Admin panel (Mahsulot qo‘shish va Buyurtmalarni ko‘rish).
* **V2 (Keyingi rivojlantirish bosqichi):**
  * Onlayn to‘lov tizimlari integratsiyasi (Click, Payme, Uzum / Stripe).
  * Telegram Bot orqali adminga yangi buyurtma haqida darhol xabar yuborish.
  * Ko‘p tillilik (O‘zbek / Rus / Ingliz).
  * Promo-kodlar va chegirmalar tizimi.