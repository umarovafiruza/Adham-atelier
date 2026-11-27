import { NextRequest, NextResponse } from 'next/server';
import { getProducts, createProduct } from '@/lib/db';
import { Product } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const isNew = searchParams.get('new') === 'true';

    let products = await getProducts();

    if (category && category !== 'all') {
      products = products.filter((p) => p.categoryId === category);
    }

    if (isNew) {
      products = products.filter((p) => p.isNewArrival);
    }

    return NextResponse.json(products);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product: Product = {
      ...body,
      id: body.id || 'prod-' + Date.now(),
      isActive: body.isActive ?? true,
    };

    const saved = await createProduct(product);
    return NextResponse.json(saved, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
