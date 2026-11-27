export type Locale = 'uz' | 'ru' | 'en';
export type Currency = 'UZS' | 'USD' | 'EUR';

export const TRANSLATIONS: Record<
  Locale,
  {
    nav: {
      all: string;
      jackets: string;
      coats: string;
      trousers: string;
      knitwear: string;
      shirts: string;
      tshirts: string;
      footwear: string;
      new: string;
    };
    hero: {
      badge: string;
      line1: string;
      line2: string;
      desc: string;
      cta1: string;
      cta2: string;
    };
    sections: {
      collections: string;
      chooseByCat: string;
      allLink: string;
      newArrivalsEyebrow: string;
      newArrivalsTitle: string;
      allNewLink: string;
      storyEyebrow: string;
      storyTitle: string;
      storySubtitle: string;
      philosophyEyebrow: string;
      philosophyQuote: string;
      philosophyDesc: string;
      philosophyCta: string;
    };
    cart: {
      title: string;
      emptyTitle: string;
      emptyDesc: string;
      goShop: string;
      subtotal: string;
      delivery: string;
      free: string;
      total: string;
      checkout: string;
    };
  }
> = {
  uz: {
    nav: {
      all: 'Barcha kiyimlar',
      jackets: 'Kurtkalar',
      coats: 'Paltolar',
      trousers: 'Shimlar',
      knitwear: 'Trikotaj',
      shirts: 'Ko‘ylaklar',
      tshirts: 'Futbolkalar',
      footwear: 'Poyabzallar',
      new: 'Yangi kolleksiya',
    },
    hero: {
      badge: "Kuz-Qish '26 Kolleksiya",
      line1: 'Bir tarafdan minimal.',
      line2: 'Bir tarafdan dahshat.',
      desc: "Arxitekturaviy siluetlar, qat’iy 90° chiziqlar va tabiiy materiallar. Har bir kiyim o‘z vazifasini mukammal bajaradi.",
      cta1: 'Asosiy PDP Ko‘rish (Suilven)',
      cta2: 'Kolleksiya katalogi',
    },
    sections: {
      collections: 'Kolleksiyalar',
      chooseByCat: 'Toifalar bo‘yicha tanlang',
      allLink: 'Barchasi',
      newArrivalsEyebrow: 'Yangi kelganlar',
      newArrivalsTitle: "New Arrivals '26",
      allNewLink: 'Barcha yangiliklar',
      storyEyebrow: 'Brend Hikoyasi • Atelier',
      storyTitle: 'Har bir tikuvda arxitektura va sifat',
      storySubtitle: 'Biz shunchaki kiyim tikmaymiz — vaqt va modadan tashqarida turadigan erkaklar obrazini yaratamiz.',
      philosophyEyebrow: 'Adham Atelier Falsafasi',
      philosophyQuote: '"Kam element × Katta masshtab × Mukammal detal."',
      philosophyDesc: "Biz kiyimni ortiqcha yorliqlar yoki arzon bezaklardan xoli qilamiz. Shakl va mato o‘zining haqiqiy qiymatini so‘zsiz namoyish etadi.",
      philosophyCta: 'Barcha kiyimlarni ko‘rish',
    },
    cart: {
      title: 'Savatcha',
      emptyTitle: 'Savatchangiz bo‘sh',
      emptyDesc: 'Siz hali hech qanday mahsulot tanlamadingiz. Kolleksiyani ko‘rib chiqing.',
      goShop: 'Katalogga o‘tish',
      subtotal: 'Oraliq summa',
      delivery: 'Yetkazib berish',
      free: 'Bepul',
      total: 'Jami to‘lov:',
      checkout: 'Rasmiylashtirish',
    },
  },
  ru: {
    nav: {
      all: 'Вся одежда',
      jackets: 'Куртки',
      coats: 'Пальто',
      trousers: 'Брюки',
      knitwear: 'Трикотаж',
      shirts: 'Рубашки',
      tshirts: 'Футболки',
      footwear: 'Обувь',
      new: 'Новая коллекция',
    },
    hero: {
      badge: "Коллекция Осень-Зима '26",
      line1: 'Минимализм в форме.',
      line2: 'Совершенство в деталях.',
      desc: 'Архитектурные силуэты, строгие линии и премиальные натуральные ткани. Каждая вещь создана для безупречного образа.',
      cta1: 'Смотреть флагман (Suilven)',
      cta2: 'Каталог коллекции',
    },
    sections: {
      collections: 'Коллекции',
      chooseByCat: 'Выбор по категориям',
      allLink: 'Все',
      newArrivalsEyebrow: 'Новые поступления',
      newArrivalsTitle: "New Arrivals '26",
      allNewLink: 'Все новинки',
      storyEyebrow: 'История бренда • Ателье',
      storyTitle: 'Архитектура и качество в каждом шве',
      storySubtitle: 'Мы не просто шьём одежду — мы создаём мужской образ вне времени и мимолетных трендов.',
      philosophyEyebrow: 'Философия Adham Atelier',
      philosophyQuote: '«Меньше деталей × Крупный масштаб × Идеальный крой.»',
      philosophyDesc: 'Мы убираем всё лишнее. Только чистая форма, благородная фактура и безупречная посадка.',
      philosophyCta: 'Смотреть всю одежду',
    },
    cart: {
      title: 'Корзина',
      emptyTitle: 'Ваша корзина пуста',
      emptyDesc: 'Вы ещё не выбрали ни одного товара. Ознакомьтесь с новой коллекцией.',
      goShop: 'Перейти в каталог',
      subtotal: 'Подытог',
      delivery: 'Доставка',
      free: 'Бесплатно',
      total: 'Итого к оплате:',
      checkout: 'Оформить заказ',
    },
  },
  en: {
    nav: {
      all: 'All Garments',
      jackets: 'Jackets',
      coats: 'Coats',
      trousers: 'Trousers',
      knitwear: 'Knitwear',
      shirts: 'Shirts',
      tshirts: 'T-Shirts',
      footwear: 'Footwear',
      new: 'New Collection',
    },
    hero: {
      badge: "Autumn-Winter '26 Collection",
      line1: 'Minimal in form.',
      line2: 'Bold in presence.',
      desc: 'Architectural silhouettes, sharp 90° lines, and natural heritage fabrics. Every garment built with purpose.',
      cta1: 'View Flagship PDP (Suilven)',
      cta2: 'Explore Catalog',
    },
    sections: {
      collections: 'Collections',
      chooseByCat: 'Shop by Category',
      allLink: 'View All',
      newArrivalsEyebrow: 'Latest Drops',
      newArrivalsTitle: "New Arrivals '26",
      allNewLink: 'All New Arrivals',
      storyEyebrow: 'Brand Story • Atelier',
      storyTitle: 'Architecture and craft in every stitch',
      storySubtitle: 'We do not just make clothes — we craft a timeless wardrobe beyond fleeting trends.',
      philosophyEyebrow: 'Adham Atelier Philosophy',
      philosophyQuote: '"Fewer Elements × Bold Scale × Pure Detail."',
      philosophyDesc: 'Stripped of unnecessary noise. Only form, fabric, and precision remain.',
      philosophyCta: 'Explore All Garments',
    },
    cart: {
      title: 'Cart',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'You have not added any garments yet. Explore the latest collection.',
      goShop: 'Go to Catalog',
      subtotal: 'Subtotal',
      delivery: 'Delivery',
      free: 'Complimentary',
      total: 'Total:',
      checkout: 'Proceed to Checkout',
    },
  },
};
