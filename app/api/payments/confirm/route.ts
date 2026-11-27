import { NextRequest, NextResponse } from 'next/server';
import { markOrderAsPaid } from '@/lib/db';
import { sendTelegramOrderNotification } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ error: 'Order ID talab qilinadi' }, { status: 400 });
    }

    const updatedOrder = await markOrderAsPaid(orderId);
    if (!updatedOrder) {
      return NextResponse.json({ error: 'Buyurtma topilmadi' }, { status: 404 });
    }

    // Notify store owner on Telegram that payment succeeded
    sendTelegramOrderNotification(updatedOrder).catch((e) =>
      console.error('Telegram payment notify error:', e)
    );

    return NextResponse.json({
      success: true,
      order: updatedOrder,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
