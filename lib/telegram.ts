import fs from 'fs/promises';
import path from 'path';
import { Order } from '@/types';
import { formatPrice } from '@/lib/utils';

const SETTINGS_PATH = path.join(process.cwd(), 'data', 'settings.json');

export interface TelegramSettings {
  botToken: string;
  chatId: string;
  enabled: boolean;
}

export async function getTelegramSettings(): Promise<TelegramSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_PATH, 'utf-8');
    const data = JSON.parse(raw);
    const botToken = (data.botToken || process.env.TELEGRAM_BOT_TOKEN || '').trim();
    const chatId = (data.chatId || process.env.TELEGRAM_CHAT_ID || '').trim();
    return {
      botToken,
      chatId,
      enabled: data.enabled ?? Boolean(botToken && chatId),
    };
  } catch {
    const botToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
    const chatId = (process.env.TELEGRAM_CHAT_ID || '').trim();
    return {
      botToken,
      chatId,
      enabled: Boolean(botToken && chatId),
    };
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function saveTelegramSettings(settings: TelegramSettings): Promise<void> {
  await fs.mkdir(path.dirname(SETTINGS_PATH), { recursive: true });
  await fs.writeFile(SETTINGS_PATH, JSON.stringify(settings, null, 2), 'utf-8');
}

export function formatOrderTelegramMessage(order: Order): string {
  const itemsText = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. <b>${escapeHtml(item.product.title)}</b>\n   O‘lcham: ${escapeHtml(item.selectedSize)} | Rang: ${escapeHtml(item.selectedColor)} | ${item.quantity} dona — ${formatPrice(item.product.price * item.quantity)}`
    )
    .join('\n');

  const statusLabels: Record<string, string> = {
    pending: '⏳ Yangi (Kutilmoqda)',
    confirmed: '✅ Tasdiqlandi',
    shipped: '🚚 Yo‘lda (Kuryerda)',
    delivered: '📦 Yetkazildi',
    cancelled: '❌ Bekor qilindi',
  };

  const paymentLabels: Record<string, string> = {
    cash: '💵 Naqd / Kuryer orqali',
    payme: '🔵 Payme',
    click: '💠 Click',
    uzum: '🟣 Uzum Bank',
    card: '💳 Visa / Mastercard',
  };

  const payMethod = paymentLabels[order.paymentMethod || 'cash'] || 'Naqd';
  const payStatus = order.paymentStatus === 'paid' ? '✅ To‘langan' : '⏳ To‘lanmagan';

  return [
    `🔔 <b>BUYURTMA #${order.id}</b>`,
    `Holati: ${statusLabels[order.status] || order.status}`,
    `To‘lov: ${payMethod} (${payStatus})`,
    ``,
    `👤 <b>Mijoz:</b> ${escapeHtml(order.customerName)}`,
    `📞 <b>Tel:</b> ${escapeHtml(order.customerPhone)}`,
    `📍 <b>Manzil:</b> ${escapeHtml(order.deliveryAddress)}`,
    order.notes ? `💬 <b>Izoh:</b> <i>"${escapeHtml(order.notes)}"</i>` : null,
    ``,
    `🛍 <b>Tovarlar:</b>`,
    itemsText,
    ``,
    `💰 <b>Jami to‘lov: ${formatPrice(order.totalAmount)}</b>`,
  ]
    .filter((line) => line !== null)
    .join('\n');
}

export async function sendTelegramOrderNotification(order: Order): Promise<boolean> {
  try {
    const { botToken, chatId, enabled } = await getTelegramSettings();
    if (!enabled || !botToken || !chatId) {
      return false;
    }

    const text = formatOrderTelegramMessage(order);

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: '✅ Tasdiqlash', callback_data: `status:confirmed:${order.id}` },
          { text: '🚚 Yo‘lda', callback_data: `status:shipped:${order.id}` },
        ],
        [
          { text: '📦 Yetkazildi', callback_data: `status:delivered:${order.id}` },
          { text: '❌ Bekor qilish', callback_data: `status:cancelled:${order.id}` },
        ],
      ],
    };

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        reply_markup: inlineKeyboard,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      console.error('Telegram API error:', errData);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Telegram notification error:', err);
    return false;
  }
}

export async function sendTelegramTestMessage(botToken: string, chatId: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: `✅ <b>ADHAM · ATELIER</b>\n\nTelegram Bot muvaffaqiyatli ulandi! Endi saytdan tushgan barcha yangi buyurtmalar shu yerga 1 soniyada yetib keladi.`,
        parse_mode: 'HTML',
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return { ok: false, error: data.description || 'Telegram API xatoligi' };
    }
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err.message };
  }
}
