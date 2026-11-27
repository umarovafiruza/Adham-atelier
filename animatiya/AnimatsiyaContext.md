# AnimatsiyaContext.md
Erkaklar klassik kiyim do'koni — animatsiyalar bo'yicha to'liq qo'llanma

Bu fayl Antigravity uchun. Mavjud dizayn, ranglar, matnlar va joylashuvga **tegma**. Faqat animatsiya qatlamini qo'sh.

---

## 1. Kayfiyat (konsepsiya)

- Premium, klassik, sokin. Har bir harakat "qimmat" tuyulsin.
- Sekin va yumshoq. Tez, sakrovchi, o'yinchoq harakatlar yo'q.
- Animatsiya kontentga xizmat qiladi: e'tiborni yo'naltiradi, bezak uchun emas.
- Qoida: "Ko'p emas, lekin juda silliq."

---

## 2. Qat'iy texnik qoidalar

1. Faqat `opacity`, `transform`, `clip-path` animatsiya qil. `width`, `height`, `top`, `left`, `margin` animatsiya qilinmaydi (qotadi).
2. Asosiy easing: `cubic-bezier(0.22, 1, 0.36, 1)`. Davomiyligi: 0.6s – 1.0s. Mayda hover'lar: 0.3s – 0.5s.
3. Boshlash uchun kutubxonasiz: **CSS transition + IntersectionObserver**. GSAP faqat keyingi bosqichda (CDN orqali).
4. Alohida fayllar: `animations.css` va `animations.js`. Hamma sahifalarga ulansin.
5. `prefers-reduced-motion` bo'lsa, animatsiyalar o'chsin.
6. Hover animatsiyalar faqat `@media (hover: hover)` qurilmalarda.
7. Mobil birinchi. Telefonda 60fps, qotish va sakrash bo'lmasin.
8. `will-change` ni faqat animatsiya paytida va kam elementga ber.
9. Bir vaqtda ekranda 3–4 tadan ortiq element animatsiya bo'lmasin (stagger bilan taqsimla).
10. Animatsiya bir marta ishlasin (scroll reveal qaytib o'chmasin), faqat maxsus joylar bundan mustasno.

---

## 3. Animatsiya tokenlari (animations.css boshiga)

```css
:root {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-fast: 0.3s;
  --dur-base: 0.6s;
  --dur-slow: 0.9s;
  --dur-xslow: 1.2s;
  --stagger: 0.08s;
  --reveal-distance: 30px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .reveal, .reveal-img, .line > span { opacity: 1 !important; transform: none !important; clip-path: none !important; }
}
```

---

## 4. Animatsiyalar katalogi

### A. Global (barcha sahifalar)

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| A1 | Sahifa kirishi | Sahifa ochilganda kontent 0.6s fade-in. Uzun loader yo'q. |
| A2 | Sahifalar orasi | Havola bosilganda sahifa 0.35s fade-out, keyingisi fade-in. |
| A3 | Header yashirinishi | Pastga scroll qilganda header tepaga yashirinadi, yuqoriga scroll qilganda qaytadi. |
| A4 | Header qisqarishi | Scroll 50px dan oshganda header balandligi kichrayadi va yupqa pastki chiziq paydo bo'ladi. |
| A5 | Havola chizig'i | Hover'da chiziq chapdan o'ngga cho'ziladi, chiqishda o'ngga qarab yo'qoladi. |
| A6 | Scroll progress | Sahifa tepasida 2px yupqa chiziq, scroll bilan to'ladi (`scaleX`). |
| A7 | Mobil menyu | Menyu ochilganda havolalar birin-ketin pastdan chiqadi (stagger 0.06s). |
| A8 | Tepaga qaytish tugmasi | Scroll 600px dan oshganda fade + translateY bilan paydo bo'ladi. |
| A9 | Footer | Footer ustunlari ko'ringanda stagger bilan chiqadi. |

### B. Bosh sahifa

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| B1 | Hero sarlavha | Qatorma-qator "mask reveal": har bir qator pastdan yuqoriga chiqadi (overflow hidden ichida). |
| B2 | Hero rasm | Sahifa ochilganda `scale(1.1)` dan `scale(1)` ga 1.4s davomida sekin tushadi. |
| B3 | Hero tugma va izoh | Sarlavhadan keyin 0.3s kechikish bilan fade + translateY. |
| B4 | Scroll ko'rsatkichi | Hero pastida kichik vertikal chiziq cheksiz sekin yuqoridan pastga yuguradi. |
| B5 | Yuguruvchi yozuv (marquee) | Brend nomi yoki "Klassik. Sifatli. Vaqt sinovidan o'tgan." satri sekin gorizontal harakatlanadi. Hover'da to'xtaydi. |
| B6 | Sarlavhalar | Bo'lim sarlavhasi qatorma-qator reveal, tagidagi ingichka chiziq chapdan cho'ziladi. |
| B7 | Kategoriya bloklari | Rasm `clip-path` bilan ochiladi (pastdan yuqoriga), keyin matn chiqadi. Hover'da rasm sekin zoom. |
| B8 | Mahsulotlar to'ri | Kartochkalar stagger bilan chiqadi (qator boshiga 0.08s kechikish). |
| B9 | Gorizontal mahsulot lentasi | Bestseller bo'limi gorizontal surilsin (`scroll-snap`), chetidagi kartochkalar yengil fade. |
| B10 | Raqamlar bloki | Agar "500+ mijoz", "10 yil" kabi raqamlar bo'lsa, ko'ringanda 0 dan sanab chiqadi (counter). |
| B11 | Tasvir + matn bo'limi | Rasm yon tomondan `clip-path` bilan ochiladi, matn qarama-qarshi tomondan fade bilan chiqadi. |
| B12 | Sharhlar (testimonial) | Sharhlar sekin almashadi (fade + translateY), avtomatik 6s dan keyin. |
| B13 | Newsletter | Input fokus olganda pastki chizig'i cho'ziladi. Yuborilganda tugma matni yumshoq almashadi ("Yuborildi"). |
| B14 | Rasmning ichki harakati | Katta rasmlar scroll paytida ramka ichida juda sekin siljiydi (maks. 5% translateY). Faqat desktop. |

### C. Katalog sahifasi

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| C1 | Mahsulot kartochkasi (hover) | Rasm `scale(1.05)`, ikkinchi rasm bo'lsa fade bilan almashadi. |
| C2 | Tezkor harakat | Hover'da kartochka pastidan "Savatga qo'shish" yoki "O'lchamni tanlash" yozuvi pastdan chiqadi (translateY 100% → 0). Faqat desktop. |
| C3 | Filtr paneli | Filtr ochilganda yon tomondan suriladi, ichidagi bandlar stagger bilan chiqadi. |
| C4 | Filtrlash natijasi | Filtr o'zgarganda eski mahsulotlar fade-out (0.25s), yangilari fade-in + stagger. |
| C5 | Saralash (sort) | Dropdown ochilganda `clip-path` yoki opacity + translateY bilan yumshoq ochiladi. |
| C6 | Yangi mahsulotlar yuklanishi | "Ko'proq ko'rsat" bosilganda yangi kartochkalar pastdan stagger bilan chiqadi. |
| C7 | Skeleton yuklanish | Ma'lumot yuklanguncha kartochka shakli kulrang, ustidan yengil yorug'lik o'tadi (shimmer). Spinner ishlatma. |
| C8 | Narx va yorliq | "Yangi" yoki "-20%" yorlig'i kartochka ko'ringanda yengil fade bilan chiqadi. |

### D. Mahsulot sahifasi

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| D1 | Galereya | Asosiy rasm almashganda fade (0.4s). Kichik rasmlar (thumbnail) faol bo'lsa pastki chiziq chiqadi. |
| D2 | Rasm kattalashtirish | Rasm ustida hover'da kursor harakatiga qarab yengil zoom (desktop), bosilganda to'liq ekran lightbox fade bilan ochiladi. |
| D3 | Ma'lumot paneli | Nom, narx, tavsif, o'lchamlar, tugma ketma-ket stagger bilan chiqadi. |
| D4 | O'lcham tanlash | Tanlanganda tanlangan o'lcham fonini yumshoq o'zgartiradi (0.3s). Tanlanmagan holda "Savatga" bosilsa, o'lchamlar qatori yengil chap-o'ng silkinadi (shake, 0.4s) va bu xatoni ko'rsatadi. |
| D5 | Rang tanlash | Rang tanlanganda rasm fade bilan almashadi, nom matni yumshoq o'zgaradi. |
| D6 | Accordion (Tavsif, Material, Yetkazib berish) | Ochilganda balandlik `grid-template-rows: 0fr → 1fr` bilan silliq o'zgaradi, "+" belgisi 45° aylanadi. |
| D7 | Savatga qo'shish tugmasi | Bosilganda matn "Qo'shildi" ga yumshoq almashadi, 1.5s dan keyin qaytadi. |
| D8 | Tegishli mahsulotlar | "Shu bilan birga olinadi" bo'limi scroll bilan stagger chiqadi. |
| D9 | Yopishqoq (sticky) panel | Mobilda pastda narx + "Savatga" paneli scroll bilan pastdan chiqadi. |

### E. Savat va buyurtma (checkout)

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| E1 | Savat paneli (drawer) | O'ngdan `translateX(100%) → 0`, orqa fon qorong'ilashadi (opacity 0 → 0.4). |
| E2 | Savatdagi mahsulot qo'shilishi | Yangi element tepadan yumshoq chiqadi (height emas, `grid-template-rows` yoki opacity). |
| E3 | Mahsulot o'chirish | Element chapga surilib fade-out bo'ladi, qolganlari silliq yuqoriga siljiydi. |
| E4 | Savat soni | Header'dagi raqam o'zgarganda eski raqam yuqoriga chiqib ketadi, yangisi pastdan kiradi. |
| E5 | Jami summa | Summa o'zgarganda raqam sekin sanab o'zgaradi (counter, 0.5s). |
| E6 | Checkout qadamlari | Qadamlar orasida o'tish: eski bo'lim fade-out, yangisi fade-in + translateX(20px). Yuqoridagi progress chizig'i to'ladi. |
| E7 | Buyurtma tasdiqlandi | Yakuniy sahifada sarlavha mask reveal, buyurtma raqami fade-in. Konfetti va shovqinli effekt yo'q. |

### F. Forma, login va profil

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| F1 | Input fokus | Pastki chiziq chapdan o'ngga cho'ziladi, label yuqoriga kichrayib chiqadi (floating label). |
| F2 | Xato xabari | Xato matni pastdan fade bilan chiqadi, input chizig'i rangi o'zgaradi. |
| F3 | Tugma yuklanishi | Yuborish paytida tugma matni "..." ga o'zgaradi (nuqtalar ketma-ket yonadi). |
| F4 | Login/Register almashishi | Ikki forma orasida fade + translateY(10px) almashadi. |
| F5 | Toast xabarlar | Xabar yuqori o'ngdan (yoki mobilda pastdan) chiqadi, 3s dan keyin fade-out. |
| F6 | Profil bo'limlari | Tab almashganda kontent fade bilan almashadi, faol tab tagidagi chiziq siljiydi. |

### G. Admin panel (minimal)

Admin panelda animatsiya **kam** bo'lsin. Tezlik muhim.

| # | Animatsiya | Tavsif |
|---|-----------|--------|
| G1 | Sahifa kirishi | Faqat 0.3s fade. |
| G2 | Statistika raqamlari | Dashboard ochilganda raqamlar sanab chiqadi (0.8s). |
| G3 | Jadval qatorlari | Hover'da fon rangi yumshoq o'zgaradi. Yangi qator qo'shilganda fade. |
| G4 | Modal oynalar | Fade + `translateY(10px) → 0` (0.3s). |
| G5 | Toast | Saqlandi / O'chirildi xabarlari (F5 kabi). |

---

## 5. Kod namunalari

### 5.1 Scroll reveal (CSS)

```css
.reveal {
  opacity: 0;
  transform: translateY(var(--reveal-distance));
  transition: opacity var(--dur-slow) var(--ease),
              transform var(--dur-slow) var(--ease);
  transition-delay: calc(var(--i, 0) * var(--stagger));
}
.reveal.show { opacity: 1; transform: none; }
```

### 5.2 Scroll reveal + stagger (JS)

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    io.unobserve(entry.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Grid ichidagi elementlarga ketma-ket kechikish berish
document.querySelectorAll('[data-stagger]').forEach((group) => {
  [...group.children].forEach((child, i) => {
    child.classList.add('reveal');
    child.style.setProperty('--i', i % 4); // qatorda 4 tadan keyin qayta boshlanadi
    io.observe(child);
  });
});
```

HTML: `<div class="grid" data-stagger> ...kartochkalar... </div>`

### 5.3 Qatorma-qator sarlavha (mask reveal)

```html
<h1 class="split">
  <span class="line"><span>Klassik kiyim,</span></span>
  <span class="line"><span>abadiy uslub</span></span>
</h1>
```

```css
.line { display: block; overflow: hidden; }
.line > span {
  display: block;
  transform: translateY(110%);
  transition: transform var(--dur-xslow) var(--ease);
  transition-delay: calc(var(--i, 0) * 0.12s);
}
.split.show .line > span { transform: translateY(0); }
```

JS: har bir `.line` ga `--i` ni berib, `.split` ni observer bilan kuzat (yoki hero uchun sahifa yuklanganda `show` qo'sh).

### 5.4 Rasm ochilishi (clip-path)

```css
.reveal-img { clip-path: inset(100% 0 0 0); transition: clip-path var(--dur-xslow) var(--ease); }
.reveal-img img { transform: scale(1.15); transition: transform 1.6s var(--ease); }
.reveal-img.show { clip-path: inset(0 0 0 0); }
.reveal-img.show img { transform: scale(1); }
```

### 5.5 Hero rasm (kirishda sekin kichrayish)

```css
.hero-img { transform: scale(1.1); animation: heroZoom 1.6s var(--ease) forwards; }
@keyframes heroZoom { to { transform: scale(1); } }
```

### 5.6 Havola chizig'i

```css
.link { position: relative; display: inline-block; }
.link::after {
  content: ''; position: absolute; left: 0; bottom: -3px;
  width: 100%; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: right;
  transition: transform 0.5s var(--ease);
}
@media (hover: hover) {
  .link:hover::after { transform: scaleX(1); transform-origin: left; }
}
```

### 5.7 Tugma (fon ichkaridan to'ladi)

```css
.btn { position: relative; overflow: hidden; z-index: 0; transition: color 0.5s var(--ease); }
.btn::before {
  content: ''; position: absolute; inset: 0; z-index: -1;
  background: var(--btn-hover-bg, #111);
  transform: translateY(101%);
  transition: transform 0.5s var(--ease);
}
@media (hover: hover) {
  .btn:hover::before { transform: translateY(0); }
  .btn:hover { color: var(--btn-hover-color, #fff); }
}
```

Rang o'zgaruvchilarini saytning mavjud palitrasiga moslab ber.

### 5.8 Mahsulot kartochkasi

```css
.product { position: relative; overflow: hidden; }
.product img { transition: transform var(--dur-slow) var(--ease), opacity 0.5s var(--ease); }
.product .img-second { position: absolute; inset: 0; opacity: 0; }
.product .quick {
  position: absolute; left: 0; right: 0; bottom: 0;
  transform: translateY(100%);
  transition: transform 0.5s var(--ease);
}
@media (hover: hover) {
  .product:hover .img-main { transform: scale(1.05); }
  .product:hover .img-second { opacity: 1; }
  .product:hover .quick { transform: translateY(0); }
}
```

### 5.9 Header: pastga scroll'da yashirin, tepaga scroll'da chiq

```css
.header { transition: transform 0.5s var(--ease), padding 0.4s var(--ease); }
.header.hide { transform: translateY(-100%); }
.header.scrolled { padding-block: 10px; border-bottom: 1px solid rgba(0,0,0,.08); }
```

```js
let lastY = window.scrollY, ticking = false;
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 50);
    header.classList.toggle('hide', y > lastY && y > 200);
    lastY = y;
    ticking = false;
  });
}, { passive: true });
```

### 5.10 Scroll progress chizig'i

```css
.progress { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 100;
  background: currentColor; transform: scaleX(0); transform-origin: left; }
```

```js
const bar = document.querySelector('.progress');
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.documentElement.scrollHeight - innerHeight);
  bar.style.transform = `scaleX(${p})`;
}, { passive: true });
```

### 5.11 Marquee (yuguruvchi yozuv)

```html
<div class="marquee"><div class="marquee-track">
  <span>Klassik · Sifatli · Zamonaviy ·</span>
  <span>Klassik · Sifatli · Zamonaviy ·</span>
</div></div>
```

```css
.marquee { overflow: hidden; white-space: nowrap; }
.marquee-track { display: inline-flex; animation: marquee 30s linear infinite; }
.marquee-track span { padding-right: 2rem; }
@keyframes marquee { to { transform: translateX(-50%); } }
@media (hover: hover) { .marquee:hover .marquee-track { animation-play-state: paused; } }
```

### 5.12 Raqamlar sanash (counter)

```js
function countUp(el, to, duration = 1200) {
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(to * eased).toLocaleString('uz-UZ');
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
// <span data-count="500">0</span>
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countUp(e.target, +e.target.dataset.count);
    counterIO.unobserve(e.target);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach((el) => counterIO.observe(el));
```

### 5.13 Savat paneli (drawer)

```css
.overlay { position: fixed; inset: 0; background: #000; opacity: 0; pointer-events: none;
  transition: opacity 0.5s var(--ease); }
.drawer { position: fixed; top: 0; right: 0; height: 100%; width: min(420px, 100%);
  transform: translateX(100%); transition: transform 0.6s var(--ease); }
body.cart-open .overlay { opacity: 0.4; pointer-events: auto; }
body.cart-open .drawer { transform: translateX(0); }
```

### 5.14 Accordion (balandlik animatsiyasiz muammosiz)

```css
.acc-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.5s var(--ease); }
.acc-body > div { overflow: hidden; }
.acc.open .acc-body { grid-template-rows: 1fr; }
.acc-icon { transition: transform 0.4s var(--ease); }
.acc.open .acc-icon { transform: rotate(45deg); }
```

### 5.15 Floating label (input)

```css
.field { position: relative; }
.field input { border: 0; border-bottom: 1px solid #ccc; padding: 18px 0 8px; width: 100%; background: transparent; }
.field label { position: absolute; left: 0; top: 18px; transition: transform 0.4s var(--ease), font-size 0.4s var(--ease); transform-origin: left; }
.field input:focus + label,
.field input:not(:placeholder-shown) + label { transform: translateY(-16px) scale(0.75); }
.field::after { content: ''; position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: left; transition: transform 0.5s var(--ease); }
.field:focus-within::after { transform: scaleX(1); }
```

Inputga `placeholder=" "` qo'yishni unutma.

### 5.16 Toast xabar

```css
.toast { position: fixed; top: 20px; right: 20px; opacity: 0; transform: translateY(-10px);
  transition: opacity 0.4s var(--ease), transform 0.4s var(--ease); pointer-events: none; }
.toast.show { opacity: 1; transform: none; }
```

```js
function toast(msg) {
  const t = document.querySelector('.toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
```

### 5.17 Skeleton (shimmer)

```css
.skeleton { background: #eee; position: relative; overflow: hidden; }
.skeleton::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.6), transparent);
  transform: translateX(-100%); animation: shimmer 1.4s infinite; }
@keyframes shimmer { to { transform: translateX(100%); } }
```

### 5.18 Xato silkinishi (shake)

```css
@keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
.shake { animation: shake 0.4s var(--ease-in-out); }
```

### 5.19 Sahifalar orasi (fade)

```css
body { opacity: 0; transition: opacity 0.5s var(--ease); }
body.ready { opacity: 1; }
body.leaving { opacity: 0; }
```

```js
window.addEventListener('DOMContentLoaded', () => document.body.classList.add('ready'));
document.querySelectorAll('a[href]').forEach((a) => {
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || a.target === '_blank' || url.hash) return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => (location.href = a.href), 350);
  });
});
```

---

## 6. GSAP bosqichi (V2, ixtiyoriy)

Kutubxonasiz variant ishlagandan keyin, ravonroq scroll animatsiyalar uchun CDN orqali ulanadi:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="animations.js"></script>
```

GSAP'ga o'tkaziladigan joylar:
- hero sarlavha va rasm kirish timeline'i
- mahsulotlar stagger (ScrollTrigger)
- tasvir bo'limlarida yengil parallax (maks. 5%)
- gorizontal scroll bo'limi (agar kerak bo'lsa)

Namuna:

```js
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('.hero .line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 })
  .from('.hero-img', { scale: 1.12, duration: 1.6 }, 0)
  .from('.hero .cta', { y: 20, opacity: 0, duration: 0.8 }, '-=0.5');

gsap.from('.product', {
  y: 40, opacity: 0, duration: 0.9, stagger: 0.1,
  scrollTrigger: { trigger: '.products', start: 'top 80%' }
});
```

---

## 7. Mobil va unumdorlik

- Hover animatsiyalar telefonda ishlamasin (`@media (hover: hover)`).
- Mobilda B14 (rasm ichki harakati) o'chirilsin.
- Marquee mobilda sekinroq (40s).
- Rasmlar `loading="lazy"`, o'lchamlari (`width`/`height`) berilsin, shunda layout sakramaydi.
- Scroll hodisalarida `requestAnimationFrame` va `{ passive: true }` ishlat.
- Skeleton va shimmer faqat haqiqiy yuklanish bo'lsa.

---

## 8. QILMA (negativ qoidalar)

- Parallax, 3D, aylanuvchi yoki sakrovchi (bounce) elementlar
- Glow, yorqin soyalar, gradient effektlar
- Kursorga ergashuvchi dumaloq (custom cursor) va shu kabi o'yinchoq effektlar
- Hamma narsani bir vaqtda animatsiya qilish
- Uzun loader yoki intro (maks. 0.6s fade)
- Scroll'ni to'xtatuvchi, "tutib" turuvchi yoki sakratuvchi (scroll-jacking) effektlar
- Matn o'qilishini qiyinlashtiradigan animatsiya (juda sekin yoki juda ko'p harakat)
- Saytning mavjud dizayni, ranglari, shriftlari va matnlarini o'zgartirish

---

## 9. Bajarish tartibi (bosqichlar)

**V1: asos** (avval shuni qil, natijani ko'rsat)
- tokenlar, reduced-motion, `animations.css` va `animations.js` ulanishi
- A1, A3, A4, A5, A6
- B1, B2, B3, B6, B8 (scroll reveal)
- C1, C2 (mahsulot kartochkasi hover)

**V2: do'kon funksiyalari**
- B5, B7, B10, B11, B13
- C3–C8 (filtr, yuklash, skeleton)
- D1–D9 (mahsulot sahifasi)
- E1–E5 (savat)

**V3: sayqal**
- A2, A7, A8, A9 (sahifa o'tishi, menyu)
- B9, B12, B14
- E6, E7, F1–F6 (checkout, formalar, toast)
- G1–G5 (admin, minimal)
- GSAP (6-bo'lim), agar kerak bo'lsa

---

## 10. Antigravity uchun ish tartibi

1. Avval mavjud fayllarni (HTML, CSS, JS) o'qi va tuzilmani tushun. Hech narsani o'chirma.
2. Faqat bitta bosqichni bajar (avval V1). Bajargach nimalarni qo'shganingni qisqa ro'yxat qilib ber.
3. Sinab ko'rish uchun qadamlar yoz (qaysi sahifada nimani tekshirish kerak).
4. Animatsiya tezligi va masofasini `:root` tokenlaridan o'zgartirish mumkinligini ayt.
5. Men "keyingi bosqich" demaguncha davom etma.

### Tekshiruv ro'yxati
- [ ] Hamma animatsiya silliq, telefonda qotmaydi
- [ ] Dizayn, ranglar va matnlar o'zgarmagan
- [ ] `prefers-reduced-motion` ishlaydi
- [ ] Hover effektlar faqat kompyuterda
- [ ] Sahifa yuklanishida sakrash (layout shift) yo'q
- [ ] Admin panel tez va sodda
