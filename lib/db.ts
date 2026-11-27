import fs from 'fs/promises';
import path from 'path';
import { Product, Order } from '@/types';
import { MOCK_PRODUCTS } from '@/data/mockProducts';

interface DatabaseSchema {
  products: Product[];
  orders: Order[];
}

const DB_PATH = path.join(process.cwd(), 'data', 'database.json');

const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-941028",
    customerName: "Jasur Rahimov",
    customerPhone: "+998 90 987 65 43",
    deliveryAddress: "Toshkent sh., Yunusobod tumani, 4-mavze, 12-uy",
    notes: "Iltimos soat 18:00 dan keyin olib keling",
    totalAmount: 1850000,
    status: "pending",
    items: [
      {
        id: "prod-1-M-Obsidian Black",
        product: MOCK_PRODUCTS[0],
        selectedSize: "M",
        selectedColor: "Obsidian Black",
        quantity: 1
      }
    ],
    createdAt: "2026-11-25T11:30:00.000Z"
  },
  {
    id: "ORD-832109",
    customerName: "Davron Aliyev",
    customerPhone: "+998 97 123 45 67",
    deliveryAddress: "Toshkent sh., Mirobod tumani, Nukus ko‘chasi, 24",
    totalAmount: 3200000,
    status: "confirmed",
    items: [
      {
        id: "prod-2-50-Charcoal Melange",
        product: MOCK_PRODUCTS[1],
        selectedSize: "50",
        selectedColor: "Charcoal Melange",
        quantity: 1
      }
    ],
    createdAt: "2026-11-25T09:15:00.000Z"
  }
];

async function ensureDb(): Promise<DatabaseSchema> {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(raw) as DatabaseSchema;
  } catch (err: any) {
    // If file doesn't exist, create it with initial seed
    const initialData: DatabaseSchema = {
      products: MOCK_PRODUCTS,
      orders: INITIAL_ORDERS,
    };
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}

async function writeDb(data: DatabaseSchema): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

// ========================
// PRODUCTS REPOSITORY
// ========================

export async function getProducts(): Promise<Product[]> {
  const db = await ensureDb();
  return db.products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const db = await ensureDb();
  return db.products.find((p) => p.slug === slug);
}

export async function getProductById(id: string): Promise<Product | undefined> {
  const db = await ensureDb();
  return db.products.find((p) => p.id === id);
}

export async function createProduct(product: Product): Promise<Product> {
  const db = await ensureDb();
  db.products.unshift(product);
  await writeDb(db);
  return product;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const db = await ensureDb();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  db.products[index] = { ...db.products[index], ...updates };
  await writeDb(db);
  return db.products[index];
}

export async function deleteProduct(id: string): Promise<boolean> {
  const db = await ensureDb();
  const initialLen = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length === initialLen) return false;

  await writeDb(db);
  return true;
}

// ========================
// ORDERS REPOSITORY
// ========================

export async function getOrders(): Promise<Order[]> {
  const db = await ensureDb();
  return db.orders;
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const db = await ensureDb();
  return db.orders.find((o) => o.id === id);
}

export async function createOrder(orderData: {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  notes?: string;
  paymentMethod?: Order['paymentMethod'];
  items: any[];
  totalAmount: number;
}): Promise<Order> {
  const db = await ensureDb();
  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

  const newOrder: Order = {
    id: orderId,
    customerName: orderData.customerName,
    customerPhone: orderData.customerPhone,
    deliveryAddress: orderData.deliveryAddress,
    notes: orderData.notes,
    paymentMethod: orderData.paymentMethod || 'cash',
    paymentStatus: 'unpaid',
    items: orderData.items,
    totalAmount: orderData.totalAmount,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  db.orders.unshift(newOrder);

  // Decrement stock for purchased items
  for (const item of orderData.items) {
    const prod = db.products.find((p) => p.id === item.product.id);
    if (prod && prod.variants) {
      const variant = prod.variants.find(
        (v) => v.size === item.selectedSize && v.colorName === item.selectedColor
      );
      if (variant && variant.stockCount > 0) {
        variant.stockCount = Math.max(0, variant.stockCount - item.quantity);
      }
    }
  }

  await writeDb(db);
  return newOrder;
}

export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<Order | null> {
  const db = await ensureDb();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return null;

  order.status = status;
  await writeDb(db);
  return order;
}

export async function markOrderAsPaid(orderId: string): Promise<Order | null> {
  const db = await ensureDb();
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return null;

  order.paymentStatus = 'paid';
  if (order.status === 'pending') {
    order.status = 'confirmed';
  }
  await writeDb(db);
  return order;
}
