import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus } from '@/lib/db';
import { getTelegramSettings, formatOrderTelegramMessage } from '@/lib/telegram';
import { Order } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const update = await request.json();

    if (update.callback_query) {
      const cb = update.callback_query;
      const data: string = cb.data || '';
      const chatId = cb.message?.chat?.id;
      const messageId = cb.message?.message_id;

      // Format: status:<newStatus>:<orderId>
      if (data.startsWith('status:')) {
        const [, newStatus, orderId] = data.split(':');
        const updatedOrder = await updateOrderStatus(orderId, newStatus as Order['status']);
        const { botToken } = await getTelegramSettings();

        if (botToken) {
          // Answer callback query to remove loading spinner in Telegram
          await fetch(`https://api.telegram.org/bot${botToken}/answerCallbackQuery`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              callback_query_id: cb.id,
              text: updatedOrder
                ? `Buyurtma holati yangilandi!`
                : `Buyurtma topilmadi`,
            }),
          });

          // Edit message text with updated status
          if (updatedOrder && chatId && messageId) {
            const newText = formatOrderTelegramMessage(updatedOrder);
            await fetch(`https://api.telegram.org/bot${botToken}/editMessageText`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                message_id: messageId,
                text: newText,
                parse_mode: 'HTML',
                reply_markup: cb.message.reply_markup,
              }),
            });
          }
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Telegram webhook error:', err);
    return NextResponse.json({ ok: true });
  }
}
