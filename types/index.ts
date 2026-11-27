export interface ProductVariant {
  id: string;
  size: string;
  colorName: string;
  colorHex: string;
  stockCount: number;
}

export interface ProductDetails {
  composition: string;
  care: string[];
  origin: string;
  modelMeasurements?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  currency: string;
  categoryId: string;
  categoryName: string;
  description: string;
  details: ProductDetails;
  deliveryInfo: string;
  images: string[];
  variants: ProductVariant[];
  availableSizes: string[];
  availableColors: { name: string; hex: string }[];
  isActive: boolean;
  isNewArrival?: boolean;
}

export interface CartItem {
  id: string; // unique item key: productId-size-color
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  notes?: string;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod?: 'cash' | 'payme' | 'click' | 'uzum' | 'card';
  paymentStatus?: 'unpaid' | 'paid';
  items: CartItem[];
  createdAt: string;
}
