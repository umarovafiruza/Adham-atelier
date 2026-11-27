# Dizayn Konteksti (Design System & UI/UX Spec)

Bu hujjat erkaklar kiyimi onlayn do‘koni uchun vizual til, UI komponentlar, tipografika va foydalanuvchi tajribasi (UX) standartlarini belgilaydi. Barcha sahifalar ushbu qoidalarga qat’iy amal qilishi kerak.

---

## 1. Dizayn Falsafasi va Estetika
* **Uslub nomi:** *Architectural Minimalism / Editorial Luxury Streetwear* (A-COLD-WALL*, SSENSE, Studio Nicholson ruhida).
* **Asosiy tamoyil — Kontrast:** Sahifa tuzilishi qat’iy 90 gradusli, 1px ingichka chiziqlar bilan bo‘lingan setkadan (grid) iborat, lekin foydalanuvchi bosadigan interaktiv elementlar (tugmalar, o‘lcham tanlagichlar, rang doiralari) to‘liq yumaloq (`pill` / `rounded-full`) shaklda bo‘ladi.
* **Soyalarsiz dizayn (Zero Drop-Shadows):** Elementlarni ajratish uchun `box-shadow` ishlatilmaydi. Buning o‘rniga `1px solid` chiziqlar va kontrastli bo‘shliqlar (whitespace) qo‘llaniladi.
* **Mahsulot — bosh qahramon:** Rasm ustiga chegirma stikerlari, yulduzchalar yoki ortiqcha tugmalar qo‘yilmaydi. Ko‘z to‘g‘ridan-to‘g‘ri kiyimga tushadi.

---

## 2. Ranglar Palitrasi (Color Tokens)

Ranglar tizimi monoxrom (oq-qora-kulrang) asosga quriladi. Rangli aksentlar faqat kiyim rasmlarida, rang tanlash doiralarida (swatches) va mikro-bildirishnomalarda ishlatiladi.

| Token nomi | HEX kodi | Vazifasi |
| :--- | :--- | :--- |
| `--bg-primary` | `#FFFFFF` | Asosiy fon va mahsulot rasmi foni |
| `--bg-secondary` | `#FAFAFA` | Yordamchi panellar, nofaol tugmalar foni (masalan, o‘lchamlar) |
| `--bg-dark` | `#0B0D12` | Top marquee bar, asosiy CTA tugma ("Add to Cart"), faol o‘lcham tugmasi |
| `--text-primary` | `#0B0D12` | Asosiy sarlavhalar, narxlar, muhim matnlar |
| `--text-secondary` | `#6E6E73` | Breadcrumbs, qo‘shimcha tavsiflar, "Size Guide", mualliflik huquqi matni |
| `--text-inverse` | `#FFFFFF` | Qora fon ustidagi matnlar |
| `--border-hairline` | `#E5E5E5` | Barcha gorizontal va vertikal 1px ajratuvchi chiziqlar |
| `--accent-alert` | `#E11D48` | Sevimlilar (Wishlist) yoki savatcha ustidagi kichik bildirishnoma nuqtasi |

---

## 3. Tipografika Tizimi (Typography)

Shrift tanlovi *Neo-Grotesque* oilasidan bo‘lishi shart — toza, geometrik va zamonaviy.
* **Tavsiya etilgan shriftlar:** `Inter`, `Plus Jakarta Sans` yoki `General Sans` (Google Fonts / Fontshare).
* **Yozuv qoidalari:** Katta sarlavhalarda harflar oralig‘i biroz zich (`letter-spacing: -0.02em`), kichik bosh harfli matnlarda (marquee) esa ochiqroq (`letter-spacing: 0.08em`).

| Element | O‘lcham (Desktop) | Qalinlik (Weight) | Line-height | Misol |
| :--- | :--- | :--- | :--- | :--- |
| **Mahsulot nomi (H1)** | `28px – 32px` | `600 (SemiBold)` | `1.15` | Suilven Quilted Jacket |
| **Mahsulot narxi** | `24px – 28px` | `500 (Medium)` | `1.2` | €1,192.00 / 1 250 000 UZS |
| **Bo‘lim sarlavhalari** | `14px – 15px` | `500 (Medium)` | `1.4` | Choose Size, Product Info |
| **Navbar menyu** | `13px – 14px` | `400 / 500` | `1.0` | Category, Collection, Focus |
| **Asosiy matn (Body)** | `13px – 14px` | `400 (Regular)` | `1.55` | Cropped quilted jacket in... |
| **Breadcrumbs / Meta** | `12px` | `400 (Regular)` | `1.4` | Home / Category / Jackets |
| **Marquee (Top bar)** | `10px – 11px` | `500 (Medium)` | `1.0` | FREE DELIVERY OVER $99 (UPPERCASE) |

---

## 4. Layout va Grid Arxitekturasi

### Mahsulot sahifasi (PDP — Reference asosida)
Desktop ekranlarda (`>= 1024px`) ekran to‘liq balandlikni (`min-h-[calc(100vh-header)]`) egallovchi **3 ustunli qat’iy setka**ga bo‘linadi:
1. **Chap ustun (`~26%` kenglik):**
   * Yuqorida: Breadcrumbs, Mahsulot nomi, Narx.
   * O‘rtada: Katta bo‘shliq (`flex-1` / `justify-between`).
   * Pastda: Akkordeon menyular (`Product Info`, `Details`, `Delivery & Returns`).
2. **Markaziy ustun (`~48%` kenglik):**
   * Chap va o‘ng tarafdan `1px solid #E5E5E5` chiziq bilan ajratilgan.
   * Yuqori sifatli model rasmi markazda, ortiqcha paddinglarsiz toza studiya fonida.
   * Ko‘p rasmli galereya uchun vertikal scroll yoki juda nozik pagination nuqtalari.
3. **O‘ng ustun (`~26%` kenglik):**
   * Yuqorida: O‘lcham tanlash (`Choose Size` + `Size Guide` havolasi), Rang tanlash (`Choose Color`).
   * O‘rtada: Katta bo‘shliq (`flex-1`).
   * Pastda: Kichik huquqiy/brend eslatmasi va harakatlar qatori (Sevimlilar yurakcha tugmasi + to‘liq kenglikdagi "Add to Cart" tugmasi).

### Mobil adaptatsiya (`< 1024px`)
Mobil qurilmalarda 3 ustun bitta vertikal oqimga tushadi:
1. Mahsulot rasmlari karuseli (eng yuqorida, to‘liq kenglikda).
2. Breadcrumbs, Mahsulot nomi va Narx.
3. O‘lcham va Rang tanlash.
4. "Add to Cart" + Sevimlilar tugmasi (ekran pastiga yopishgan *sticky bar* sifatida ham berish mumkin).
5. Akkordeon ma’lumotlar (`Product Info`, `Details`, `Delivery & Returns`).

---

## 5. Komponentlar Anatomiyasi

* **Top Marquee Bar:** Balandligi `32px – 36px`, fon `#0B0D12`, cheksiz silliq chapga harakatlanuvchi matn.
* **Header (Navbar):** Balandligi `64px – 72px`, pastki `1px` chiziq. Chapda minimal brend logotipi, markazda navigatsiya havolalari (dropdown belgisi bilan), o‘ngda utilitalar (Wishlist, Cart, User Profile).
* **Size Pill Buttons:** Balandligi `34px`, kengligi `44px+`, `border-radius: 9999px`.
  * *Default:* fon `#F5F5F5`, matn `#0B0D12`.
  * *Hover:* fon `#EAEAEA`.
  * *Active (Selected):* fon `#0B0D12`, matn `#FFFFFF`.
  * *Out of stock:* xira (`opacity: 0.35`), ustidan chizilgan (`line-through`), bosilmaydi.
* **Color Swatches:** `24px x 24px` aylana. Tanlangan rang ichida kichik oq nuqta (`6px`) yoki tashqi `1px` halqa (ring) paydo bo‘ladi.
* **Primary CTA Button ("Add to Cart"):** Balandligi `48px – 52px`, `border-radius: 9999px`, fon `#0B0D12`, matn `#FFFFFF`, `font-weight: 500`. *(Eslatma: Referensda "Add to Card" deb yozilgan, bu imlo xatosi — bizda to‘g‘ri "Add to Cart" yoki "Savatga qo‘shish" bo‘ladi).*
* **Wishlist Icon Button:** `48px x 48px` to‘liq aylana, `1px solid #E5E5E5` chegara, markazda minimal yurakcha ikonka.
* **Accordion:** Har bir band orasida `1px solid #E5E5E5` chiziq, o‘ng tarafda `+` va `-` belgilari.

---

## 6. Fotografiya va Media Standartlari
* **Fon:** Mutlaqo toza oq (`#FFFFFF`) yoki och kulrang (`#F7F7F7`) studiya foni.
* **Kompozitsiya:** Model to‘liq yoki beldan yuqori kadrda, tabiiy/jiddiy (editorial) pozada.
* **Proporsiya (Aspect Ratio):** Katalog kartochkalari uchun `3:4`, PDP markaziy rasm uchun `3:4` yoki `4:5`.

---

## 7. Mikro-interaksiyalar va Animatsiyalar
* Barcha hover effektlar tez va silliq bo‘lishi kerak (`transition: all 0.2s ease`).
* Akkordeon ochilib-yopilishi silliq (smooth height transition).
* Savatcha (Cart) alohida sahifaga o‘tmasdan, o‘ng tomondan sirpanib chiqadigan **Slide-over Drawer** ko‘rinishida ochiladi.

---

## 8. Qizil Chiziqlar (Nimalarni QILMASLIK kerak)
1. **Qattiq soyalar (box-shadow) ishlatmang** — arxitekturaviy ko‘rinishni buzadi.
2. **Rangli gradientlar va neon ranglardan qoching.**
3. **Karta burchaklarini haddan tashqari yumaloqlamang** — rasmlar va grid kataklari qat’iy to‘g‘ri burchakli (`rounded-none`), faqat tugma va badge’lar yumaloq (`rounded-full`) bo‘ladi.
4. **Matnni ko‘paytirib yubormang** — har bir so‘z o‘z o‘rnida va qisqa bo‘lsin.