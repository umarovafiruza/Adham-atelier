import { Product } from "@/types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Suilven Quilted Jacket",
    slug: "suilven-quilted-jacket",
    price: 1850000,
    currency: "UZS",
    categoryId: "jackets",
    categoryName: "Jackets",
    description: "Cropped quilted jacket crafted in recycled technical nylon with high-density thermal insulation. Features an architectural funnel neck, clean hidden zip placket, and tonal snap closures.",
    details: {
      composition: "Outer: 100% Recycled Technical Polyamide. Lining: 100% Cupro. Fill: 90% White Duck Down, 10% Feather.",
      care: [
        "Specialist dry clean only",
        "Do not bleach or tumble dry",
        "Iron at low temperature if necessary"
      ],
      origin: "Crafted in Portugal",
      modelMeasurements: "Model is 188cm / 6'2\" wearing size L"
    },
    deliveryInfo: "Standard complimentary courier delivery in Tashkent within 24 hours. Express regional shipping 2-3 business days. 14-day return guarantee.",
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["S", "M", "L", "XL"],
    availableColors: [
      { name: "Obsidian Black", hex: "#0B0D12" },
      { name: "Earth Brown", hex: "#5C4033" },
      { name: "Slate Grey", hex: "#708090" }
    ],
    variants: [
      { id: "var-1-1", size: "S", colorName: "Obsidian Black", colorHex: "#0B0D12", stockCount: 4 },
      { id: "var-1-2", size: "M", colorName: "Obsidian Black", colorHex: "#0B0D12", stockCount: 6 },
      { id: "var-1-3", size: "L", colorName: "Obsidian Black", colorHex: "#0B0D12", stockCount: 5 },
      { id: "var-1-4", size: "XL", colorName: "Obsidian Black", colorHex: "#0B0D12", stockCount: 2 },
      { id: "var-1-5", size: "M", colorName: "Earth Brown", colorHex: "#5C4033", stockCount: 3 },
      { id: "var-1-6", size: "L", colorName: "Earth Brown", colorHex: "#5C4033", stockCount: 4 },
      { id: "var-1-7", size: "M", colorName: "Slate Grey", colorHex: "#708090", stockCount: 2 }
    ],
    isActive: true,
    isNewArrival: true
  },
  {
    id: "prod-2",
    title: "Double-Breasted Cashmere Overcoat",
    slug: "double-breasted-cashmere-overcoat",
    price: 3200000,
    currency: "UZS",
    categoryId: "coats",
    categoryName: "Outerwear",
    description: "Relaxed tailored silhouette with dropped shoulders and peak lapels. Spun from heavyweight Italian virgin wool and cashmere blend for substantial drape and warmth.",
    details: {
      composition: "85% Virgin Wool, 15% Cashmere. Horn button closure.",
      care: [
        "Dry clean only by luxury garment specialist",
        "Store on wide wooden hanger with garment cover"
      ],
      origin: "Tailored in Italy",
      modelMeasurements: "Model is 186cm wearing size M"
    },
    deliveryInfo: "Complimentary signature courier delivery with garment hanger and dust bag.",
    images: [
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["48", "50", "52", "54"],
    availableColors: [
      { name: "Charcoal Melange", hex: "#2B2D2F" },
      { name: "Camel", hex: "#C19A6B" }
    ],
    variants: [
      { id: "var-2-1", size: "48", colorName: "Charcoal Melange", colorHex: "#2B2D2F", stockCount: 2 },
      { id: "var-2-2", size: "50", colorName: "Charcoal Melange", colorHex: "#2B2D2F", stockCount: 4 },
      { id: "var-2-3", size: "52", colorName: "Charcoal Melange", colorHex: "#2B2D2F", stockCount: 3 }
    ],
    isActive: true,
    isNewArrival: true
  },
  {
    id: "prod-3",
    title: "Wide-Leg Pleated Wool Trousers",
    slug: "wide-leg-pleated-wool-trousers",
    price: 1100000,
    currency: "UZS",
    categoryId: "trousers",
    categoryName: "Trousers",
    description: "Voluminous wide-leg cut with deep double front pleats and cleanly pressed center creases. Minimal extended waistband with side-adjuster metal tabs.",
    details: {
      composition: "100% High-twist Tropical Wool. Cupro half-lining.",
      care: ["Dry clean only", "Steam press on reverse side"],
      origin: "Crafted in Portugal",
      modelMeasurements: "Model is 185cm wearing waist 32"
    },
    deliveryInfo: "Delivery within 24-48 hours. Hem alterations guide provided.",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["30", "32", "34", "36"],
    availableColors: [
      { name: "Dark Navy", hex: "#0E1524" },
      { name: "Concrete Grey", hex: "#8E9196" }
    ],
    variants: [
      { id: "var-3-1", size: "30", colorName: "Dark Navy", colorHex: "#0E1524", stockCount: 3 },
      { id: "var-3-2", size: "32", colorName: "Dark Navy", colorHex: "#0E1524", stockCount: 5 },
      { id: "var-3-3", size: "34", colorName: "Dark Navy", colorHex: "#0E1524", stockCount: 4 }
    ],
    isActive: true,
    isNewArrival: false
  },
  {
    id: "prod-4",
    title: "Heavyweight Boxy Mohair Knit",
    slug: "heavyweight-boxy-mohair-knit",
    price: 1350000,
    currency: "UZS",
    categoryId: "knitwear",
    categoryName: "Knitwear",
    description: "Brushed mohair-blend sweater in a boxy, cropped drape. Dense 5-gauge knit with ribbed collar, hem, and cuffs for a modern architectural silhouette.",
    details: {
      composition: "60% Mohair, 30% Virgin Wool, 10% Polyamide.",
      care: ["Hand wash cold with wool detergent", "Dry flat", "Do not hang"],
      origin: "Made in Scotland",
      modelMeasurements: "Model is 187cm wearing size L"
    },
    deliveryInfo: "Ships immediately from regional warehouse.",
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["S", "M", "L"],
    availableColors: [
      { name: "Olive Moss", hex: "#4B5320" },
      { name: "Bone White", hex: "#E3DAC9" }
    ],
    variants: [
      { id: "var-4-1", size: "S", colorName: "Bone White", colorHex: "#E3DAC9", stockCount: 3 },
      { id: "var-4-2", size: "M", colorName: "Bone White", colorHex: "#E3DAC9", stockCount: 4 },
      { id: "var-4-3", size: "L", colorName: "Bone White", colorHex: "#E3DAC9", stockCount: 2 }
    ],
    isActive: true,
    isNewArrival: true
  },
  {
    id: "prod-5",
    title: "Structured Minimalist Poplin Shirt",
    slug: "structured-minimalist-poplin-shirt",
    price: 750000,
    currency: "UZS",
    categoryId: "shirts",
    categoryName: "Shirts",
    description: "Crisp organic cotton poplin cut with a contemporary straight hem and concealed mother-of-pearl button placket. Subtle box pleat at the yoke.",
    details: {
      composition: "100% GOTS Certified Long-Staple Egyptian Cotton.",
      care: ["Machine wash 30°C delicate", "Hot steam iron while damp"],
      origin: "Crafted in Turkey",
      modelMeasurements: "Model is 184cm wearing size 40"
    },
    deliveryInfo: "Packaged in signature archival tissue box.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["38", "40", "42", "44"],
    availableColors: [
      { name: "Chalk White", hex: "#F8F8F8" },
      { name: "Pale Sky", hex: "#CFD8DC" }
    ],
    variants: [
      { id: "var-5-1", size: "38", colorName: "Chalk White", colorHex: "#F8F8F8", stockCount: 6 },
      { id: "var-5-2", size: "40", colorName: "Chalk White", colorHex: "#F8F8F8", stockCount: 8 },
      { id: "var-5-3", size: "42", colorName: "Chalk White", colorHex: "#F8F8F8", stockCount: 5 }
    ],
    isActive: true,
    isNewArrival: false
  },
  {
    id: "prod-6",
    title: "280GSM Heavy Cotton Oversized Tee",
    slug: "280gsm-heavy-cotton-oversized-tee",
    price: 390000,
    currency: "UZS",
    categoryId: "t-shirts",
    categoryName: "T-Shirts",
    description: "Dense 280GSM combed cotton jersey designed for a drape that holds its shape. Features an oversized drop-shoulder cut and 3cm thick ribbed collar.",
    details: {
      composition: "100% Heavy Combed Ring-Spun Cotton.",
      care: ["Machine wash cold inside out", "Hang dry in shade", "Do not tumble dry"],
      origin: "Knitted in Uzbekistan",
      modelMeasurements: "Model is 183cm wearing size L"
    },
    deliveryInfo: "Same-day courier dispatch in Tashkent for orders before 14:00.",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["S", "M", "L", "XL"],
    availableColors: [
      { name: "Washed Black", hex: "#1C1C1E" },
      { name: "Optic White", hex: "#FFFFFF" },
      { name: "Raw Ecru", hex: "#E8E4DA" }
    ],
    variants: [
      { id: "var-6-1", size: "S", colorName: "Washed Black", colorHex: "#1C1C1E", stockCount: 10 },
      { id: "var-6-2", size: "M", colorName: "Washed Black", colorHex: "#1C1C1E", stockCount: 15 },
      { id: "var-6-3", size: "L", colorName: "Washed Black", colorHex: "#1C1C1E", stockCount: 12 },
      { id: "var-6-4", size: "XL", colorName: "Washed Black", colorHex: "#1C1C1E", stockCount: 8 }
    ],
    isActive: true,
    isNewArrival: true
  },
  {
    id: "prod-7",
    title: "Calfskin Minimal Chelsea Boot",
    slug: "calfskin-minimal-chelsea-boot",
    price: 2400000,
    currency: "UZS",
    categoryId: "footwear",
    categoryName: "Footwear",
    description: "One-piece wholecut upper in matte full-grain calf leather. Goodyear welted storm welt construction on a lightweight Vibram lug sole.",
    details: {
      composition: "100% Full Grain Italian Calfskin. Vibram Morflex rubber sole.",
      care: ["Clean with horsehair brush", "Condition with natural beeswax cream"],
      origin: "Handcrafted in Spain",
      modelMeasurements: "Fits true to EU size"
    },
    deliveryInfo: "Complimentary shoe horn and archival cedar dust bags included.",
    images: [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["41", "42", "43", "44", "45"],
    availableColors: [
      { name: "Matte Black", hex: "#0D0D0E" },
      { name: "Dark Espresso", hex: "#3B2F2F" }
    ],
    variants: [
      { id: "var-7-1", size: "41", colorName: "Matte Black", colorHex: "#0D0D0E", stockCount: 2 },
      { id: "var-7-2", size: "42", colorName: "Matte Black", colorHex: "#0D0D0E", stockCount: 3 },
      { id: "var-7-3", size: "43", colorName: "Matte Black", colorHex: "#0D0D0E", stockCount: 4 },
      { id: "var-7-4", size: "44", colorName: "Matte Black", colorHex: "#0D0D0E", stockCount: 2 }
    ],
    isActive: true,
    isNewArrival: false
  },
  {
    id: "prod-8",
    title: "Raw Denim Relaxed Carpenter Jeans",
    slug: "raw-denim-relaxed-carpenter-jeans",
    price: 980000,
    currency: "UZS",
    categoryId: "trousers",
    categoryName: "Trousers",
    description: "14.5oz Japanese selvedge denim woven on vintage shuttle looms. Unwashed rigid indigo finish designed to soften and fade uniquely over time.",
    details: {
      composition: "100% Ring-Spun Cotton. Red-line selvedge ID.",
      care: ["Wear for 6 months before first wash", "Hand wash cold inside out with salt"],
      origin: "Woven in Kojima, Japan",
      modelMeasurements: "Model is 185cm wearing waist 32"
    },
    deliveryInfo: "Complimentary raw hem alteration card included.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1200&auto=format&fit=crop"
    ],
    availableSizes: ["30", "32", "34", "36"],
    availableColors: [
      { name: "Raw Deep Indigo", hex: "#1A2238" }
    ],
    variants: [
      { id: "var-8-1", size: "30", colorName: "Raw Deep Indigo", colorHex: "#1A2238", stockCount: 4 },
      { id: "var-8-2", size: "32", colorName: "Raw Deep Indigo", colorHex: "#1A2238", stockCount: 6 },
      { id: "var-8-3", size: "34", colorName: "Raw Deep Indigo", colorHex: "#1A2238", stockCount: 5 }
    ],
    isActive: true,
    isNewArrival: true
  }
];

export const CATEGORIES = [
  { id: "all", name: "Barcha kiyimlar", count: 8 },
  { id: "jackets", name: "Kurtkalar", count: 1 },
  { id: "coats", name: "Paltolar", count: 1 },
  { id: "trousers", name: "Shimlar & Jinsi", count: 2 },
  { id: "knitwear", name: "Trikotaj", count: 1 },
  { id: "shirts", name: "Ko‘ylaklar", count: 1 },
  { id: "t-shirts", name: "Futbolkalar", count: 1 },
  { id: "footwear", name: "Poyabzallar", count: 1 }
];
