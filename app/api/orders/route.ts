import { NextRequest, NextResponse } from 'next/server';
import { getOrders, createOrder } from '@/lib/db';
import { sendTelegramOrderNotification } from '@/lib/telegram';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let orders = await getOrders();
    if (status && status !== 'all') {
      orders = orders.filter((o) => o.status === status);
    }

    return NextResponse.json(orders);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerName, customerPhone, deliveryAddress, notes, paymentMethod, items, totalAmount } = body;

    if (!customerName || !customerPhone || !deliveryAddress || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Barcha majburiy maydonlar to‘ldirilishi shart' },
        { status: 400 }
      );
    }

    const order = await createOrder({
      customerName,
      customerPhone,
      deliveryAddress,
      notes,
      paymentMethod,
      items,
      totalAmount,
    });

    // Await Telegram notification so serverless platforms (e.g. Vercel) don't terminate it early
    try {
      await sendTelegramOrderNotification(order);
    } catch (e) {
      console.error('Telegram send failed:', e);
    }

    return NextResponse.json(order, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
