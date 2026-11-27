# ADHAM · ATELIER | Architectural Menswear Online Store

> **"Bir tarafdan minimal, bir tarafdan dahshat."**  
> Zamonaviy va editorial erkaklar kiyimi onlayn do‘koni (A-COLD-WALL*, Studio Nicholson, SSENSE estetikasida).

---

## 🌟 Asosiy Xususiyatlar

1. **Dizayn Tizimi (Design System & Style Guide):**
   - Fon: `--c-bg: #F9F8F6`, `--c-ink: #0D1216`, `--c-chip: #EDEEE9`
   - Shrift: **Manrope** geometrik grotesk
   - Shakllar tili: Interaktiv elementlar (tugmalar, swatchlar, pills) to‘liq yumaloq (`rounded-full`), rasm va kartalar mutlaqo burchaksiz (`0px`)
   - Qat’iy 90° 1px ingichka hairline ajratgichlar, soyalarsiz toza arxitektura
   - Jonli Style Guide: [`/styleguide.html`](http://localhost:3000/styleguide.html)

2. **Flagship Mahsulot Sahifasi (PDP — 3 Ustunli Arxitektura):**
   - **Chap ustun:** Breadcrumbs, sarlavha, narx (bir xil o‘lchamda) va pastda `+`/`−`li Akkordeonlar (*Mahsulot haqida, Tafsilotlar, Yetkazib berish*)
   - **Markaziy ustun:** Yuqori aniqlikdagi studiya modeli rasmlari va galereya
   - **O‘ng ustun:** O‘lcham tanlash (Pills), Size Guide modal oynasi, Rang doiralari (Swatches), Sevimlilar va qora "Savatga qo‘shish" CTA tugmasi
   - Responsiv mobil adaptatsiya

3. **Storefront Sahifalari:**
   - **Bosh sahifa (`/`):** Editorial Hero, Toifalar plitkalari, New Arrivals (4 ustunli grid), Brend bayonoti
   - **Katalog (`/shop`):** Toifalar tabletkalari, Narx va yangilik bo‘yicha saralash
   - **Slide-over Savatcha (Cart Drawer):** Mahsulot sonini oshirish/kamaytirish, bepul yetkazib berish indikatori, jami summa
   - **Sevimlilar (`/wishlist`):** Saqlangan kiyimlar
   - **Buyurtma berish (`/checkout`):** 2 ustunli toza buyurtma formasi va qabul qilinganlik xabarnomasi

4. **Boshqaruv Paneli (Admin Panel MVP):**
   - **Admin Kirish (`/admin/login`):** Parol: `admin2026`
   - **Dashboard (`/admin`):** Jami daromad, kutilayotgan buyurtmalar, oxirgi buyurtmalar jadvali
   - **Buyurtmalar (`/admin/orders`):** Mijoz ma’lumotlari, kiyimlar tarkibi va holatini o‘zgartirish (`Yangi` ➔ `Tasdiqlandi` ➔ `Yo‘lda` ➔ `Yetkazildi`)
   - **Mahsulotlar (`/admin/products`):** Yangi mahsulot qo‘shish (nomi, narxi, rasm URL, o‘lcham va ranglar), o‘chirish

---

## 🛠 Texnologik Stek

- **Freymvork:** [Next.js](https://nextjs.org) (App Router, Turbopack, Server & Client Components)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) + CSS Custom Variables
- **Ikonkalar:** [Lucide React](https://lucide.dev)
- **State Management:** [Zustand](https://zustand-demo.pmnd.rs) + LocalStorage Persistence
- **Tipografiya:** Google Font Manrope

---

## 🚀 Ishga Tushirish (Local Setup)

```bash
# 1. Bog'liqliklarni o'rnatish
npm install

# 2. Dasturni ishga tushirish (Development server)
npm run dev

# 3. Brauzerda ochish
http://localhost:3000
```

---

## 📦 Production Build & Vercel Deploy

```bash
# Production uchun build qilish
npm run build

# Production serverni ishga tushirish
npm run start
```

### Vercel'ga chiqarish:
1. Loyihani GitHub'ga yuklang:
   ```bash
   git init
   git add .
   git commit -m "feat: complete V1 online store and admin panel"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. [Vercel](https://vercel.com) hisobingizga kiring va "Add New Project" orqali repozitoriyni tanlang.
3. Deploy tugmasini bosing — avtomatik tarzda bepul `.vercel.app` domenida ishga tushadi!

---

## 👤 Muallif
**ADHAM ATELIER** — 2026. Barcha huquqlar himoyalangan.
