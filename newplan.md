# ADHAM ATELIER — Yangi Rivojlanish Rejasi (New Improvement Plan)

> **Hujjat maqsadi:** Loyihaning V1 MVP bosqichi muvaffaqiyatli yakunlangach, onlayn do‘konni real biznes talablariga mos, yuqori konversiyali, avtomatlashtirilgan va to‘liq integratsiyalangan **V2 (Enterprise/Luxury E-commerce)** darajasiga olib chiqish bo‘yicha bosqichma-bosqich yo‘l xaritasi (Roadmap).

---

## 🗺️ Umumiy Bosqichlar Xaritasi

```text
V1 (MVP) [Tugallandi] 
  │
  ├── 1-Bosqich: Real Ma’lumotlar Bazasi & Bulutli Storage (Supabase)
  ├── 2-Bosqich: Telegram Bot & Real-Time Xabarnomalar
  ├── 3-Bosqich: Onlayn To‘lov Tizimlari (Payme, Click, Uzum)
  ├── 4-Bosqich: Mijoz Kabineti & SMS / Google Autentifikatsiya
  ├── 5-Bosqich: Professional Qidiruv (Live Search) & "Complete The Look"
  ├── 6-Bosqich: Kengaytirilgan Admin Analitika & Omborni Boshqarish
  └── 7-Bosqich: Ko‘p tillilik (O‘zbek / Rus / Ingliz) & PWA Mobil Ilova
```

---

## 1-Bosqich: Real Ma’lumotlar Bazasi va Bulutli Storage (Database Migration) ✅
**Maqsad:** Brauzer `localStorage` xotirasidan xavfsiz va markazlashgan bulutli bazaga o‘tish.

* [x] **Supabase (PostgreSQL) loyihasini ulash & Arxitektura:**
  * `products`, `categories`, `product_variants` (o‘lcham, rang, qoldiq soni) jadvallari, indekslar va RLS xavfsizlik qoidalari (`supabase/schema.sql`).
  * `.env.example` va `lib/supabase.ts` klient integratsiyasi.
* [x] **Server-side Doimiy Ma’lumotlar Bazasi:**
  * `lib/db.ts` va `data/database.json` orqali to‘liq server-side xotira (buyurtmalar va mahsulotlar hech qachon yo‘qolmaydi).
* [x] **Storage & Fayl Yuklash:**
  * `POST /api/upload` API: Admin paneldan kiyim rasmlarini kompyuter/telefondan to‘g‘ridan-to‘g‘ri yuklash.
* [x] **Server Actions & API Routes:**
  * `GET /api/products`, `POST /api/products`, `PUT /api/products/[id]`, `DELETE /api/products/[id]`
  * `GET /api/orders`, `POST /api/orders`, `PATCH /api/orders/[id]`
  * Barcha mahsulotlar va buyurtmalarni server orqali xavfsiz boshqarish.
  * Har bir o‘lcham uchun ombor qoldig‘i (`stockCount`) — buyurtma berilganda qoldiq soni avtomatik kamayishi va 0 bo‘lganda kiyim sahifasida o‘sha o‘lcham ustidan chizilib, "Sotuvda tugadi" ko‘rinishi.
* [x] **Admin Mahsulotlarni Tahrirlash (Edit):**
  * Admin paneldan narxni o‘zgartirish, qoldiqni to‘ldirish va yangi rasm yuklash.

**Kutilayotgan natija:** Mahsulotlar va buyurtmalar barcha qurilmalarda real vaqtda yangilanadi, ma’lumotlar yo‘qolmaydi.

---

## 2-Bosqich: Telegram Bot orqali Avtomatlashtirish ✅
**Maqsad:** Saytdagi har bir yangi buyurtmani do‘kon egasi va menejerlarga 1 soniya ichida yetkazish.

* [x] **Telegram Bot Integratsiyasi (`lib/telegram.ts`):**
  * Xaridor saytda buyurtmani tasdiqlashi bilan adminga/guruhga barcha tafsilotlar (mijoz, telefon, manzil, kiyimlar va jami summa) bilan xabar borishi.
* [x] **Inline tugmalar & Webhook (`app/api/telegram/webhook/route.ts`):**
  * Botdagi `[✅ Tasdiqlash]`, `[🚚 Yo‘lda]`, `[📦 Yetkazildi]`, `[❌ Bekor qilish]` tugmalari bosilganda sayt bazasidagi buyurtma holati ham avtomatik o‘zgaradi.
* [x] **Admin Telegram Sozlamalar Sahifasi (`/admin/settings`):**
  * Do‘kon egasi kodga tegmasdan o‘z Bot Tokeni va Chat ID sini kiritishi hamda "Test Xabar Yuborish" tugmasi orqali tekshirishi mumkin.

**Kutilayotgan natija:** Buyurtmalarni qayta ishlash tezligi 5 barobarga oshadi, birorta ham xaridor e’tibordan chetda qolmaydi.

---

## 3-Bosqich: Mahalliy va Xalqaro To‘lov Tizimlari (Payment Gateways) ✅
**Maqsad:** "Kuryerga naqd to‘lash" bilan birga xavfsiz onlayn to‘lovlarni joriy etish.

* [x] **Payme, Click Up, Uzum Bank & Visa/Mastercard integratsiyasi:** Checkout sahifasida to‘lov turini tanlash va `/payment/[orderId]` onlayn to‘lov shlyuzi.
* [x] **To‘lov holatini tasdiqlash (`POST /api/payments/confirm`):** To‘lov muvaffaqiyatli o‘tgach, buyurtma holatini avtomatik **"To‘landi"** va **"Tasdiqlandi"** ga o‘tkazish hamda Telegramga xabar yuborish.
* [x] **Admin Panelda to‘lov nazorati:** Buyurtmalar ro‘yxatida to‘lov usuli va holati ko‘rinadi.

**Kutilayotgan natija:** Xaridorlar uchun to‘liq to‘lov erkinligi va oldindan to‘lov orqali bekor qilishlar sonining keskin kamayishi.

---

## 4-Bosqich: Shaxsiy Kabinet va SMS Autentifikatsiya ✅
**Maqsad:** Doimiy mijozlarni shakllantirish va ularning sodiqligini oshirish.

* [x] **Telefon orqali kirish (SMS OTP - `/api/auth/otp`):** 4 xonali SMS kod bilan tezkor kirish (parol eslab qolish shart emas).
* [x] **Mijoz Kabineti (`/account`):**
  * "Mening buyurtmalarim" tarixi va jonli kuryer holatini kuzatish (Tracking bar: *Qabul qilindi ➔ Tayyorlanmoqda ➔ Yo‘lda ➔ Yetkazildi*).
  * Saqlangan yetkazib berish manzillari (Checkout formasi avtomatik to‘ldiriladi).
  * Shaxsiy o‘lcham profilini saqlab qo‘yish (masalan: "Ustki kiyim L, Shim 32").

**Kutilayotgan natija:** Xarid jarayoni 2 barobar tezlashadi va mijozlar do‘konga qayta murojaat qiladi.

---

## 5-Bosqich: Professional Qidiruv va "Complete the Look" (Cross-Sell) ✅
**Maqsad:** O‘rtacha chek miqdorini oshirish va xaridor tajribasini boyitish.

* [x] **Tezkor qidiruv modali (`Cmd+K` / `Ctrl+K` — `SearchModal.tsx`):**
  * Klaviaturada yoki Navbar’dan qidirish, mahsulot rasmi va narxi bilan jonli natijalar.
* [x] **"Obrazni to‘ldiring" (Complete the Look) bloki:**
  * Mahsulot sahifasida (PDP) o‘sha kiyimga mos keladigan boshqa toifadagi kiyimlarni tavsiya qilish.
* [x] **Promo-kodlar tizimi:**
  * Savatchada chegirma kodlarini qo‘llash (`ADHAM10`, `YANGI2026`, `VIP20`).
* [x] **Zaxira bildirishnomasi:**
  * Sotuvda 3 tadan kam qolgan kiyimlarda *"⚠️ Sotuvda faqat 2 dona qoldi"* eslatmasi.

**Kutilayotgan natija:** Saytning konversiyasi va savatdagi o‘rtacha tovarlar soni ortadi.

---

## 6-Bosqich: Admin Analitika va Ombor Boshqaruvi ✅
**Maqsad:** Biznes egasi uchun to‘liq moliyaviy va ombor hisobotlarini taqdim etish.

* [x] **Moliyaviy hisobotlar va grafiklar (`/admin`):**
  * Toifalar bo‘yicha tushum grafigi.
  * Eng ko‘p sotilayotgan **"Top-5"** kiyimlar reytingi.
  * O‘rtacha xarid cheki (**Average Order Value — AOV**).
* [x] **Invoys va Chek chop etish (`/admin/orders`):**
  * Har bir buyurtma uchun chiroyli do‘kon chekini generatsiya qilish va `Chop etish (PDF)` tugmasi orqali printerga yuborish.

**Kutilayotgan natija:** Do‘kon egasi biznesini ma’lumotlar (data-driven) asosida boshqaradi.

---

## 7-Bosqich: Ko‘p tillilik (i18n) va PWA Mobil Ilova ✅
**Maqsad:** Xalqaro auditoriyaga chiqish va mobil foydalanuvchilar sonini oshirish.

* [x] **Ko‘p tillilik (`lib/i18n.ts`):**
  * O‘zbekcha (Lotin), Ruscha (Русский), Inglizcha (English) tillari o‘rtasida bir zumda almashish.
* [x] **Valyuta almashtirish (`lib/utils.ts`):**
  * `UZS` (so‘m), `USD` ($), `EUR` (€) bo‘yicha avtomatik konvertatsiya.
* [x] **Progressive Web App (PWA — `public/manifest.json`):**
  * Saytni telefonga (iOS va Android) ilova kabi o‘rnatib olish (`Add to Home Screen`) tayyor.

**Kutilayotgan natija:** ADHAM Atelier brendi nafaqat O‘zbekistonda, balki xalqaro miqyosda ham mijozlarga xizmat qila oladi.

---

## 🏁 Xulosa va Tavsiya

| Bosqich | Qiyinlik darajasi | Taxminiy vaqt | Biznesga foydasi |
| :--- | :---: | :---: | :--- |
| **1. Supabase (Baza & Rasmlar)** | O‘rta | 1–2 kun | Ma’lumotlar xavfsizligi va barqarorlik |
| **2. Telegram Bot** | Oson-O‘rta | 1 kun | 100% tezkor buyurtma qabul qilish |
| **3. To‘lov tizimlari (Payme/Click)** | O‘rta | 2–3 kun | Avtomatik tushum va qulaylik |
| **4. Shaxsiy Kabinet & SMS** | O‘rta | 2 kun | Mijozlar sodiqligi va takroriy xarid |
| **5. Search & Complete the Look** | Oson | 1 kun | Sotuv hajmining o‘sishi |
| **6. Admin Analitika & Invoys** | O‘rta | 1–2 kun | Biznes nazorati |
| **7. i18n & PWA** | O‘rta | 2 kun | Xalqaro brend maqomi |

> 💡 **Tavsiya etiladigan birinchi qadam:** **1-bosqich (Supabase)** va **2-bosqich (Telegram Bot)** ni amalga oshirish. Bu do‘konni darhol real sotuvlarga tayyor holatga keltiradi!
