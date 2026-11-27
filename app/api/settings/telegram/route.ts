import { NextRequest, NextResponse } from 'next/server';
import {
  getTelegramSettings,
  saveTelegramSettings,
  sendTelegramTestMessage,
} from '@/lib/telegram';

export async function GET() {
  try {
    const settings = await getTelegramSettings();
    return NextResponse.json({
      botToken: settings.botToken,
      chatId: settings.chatId,
      enabled: settings.enabled,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { botToken, chatId, enabled, test } = body;

    if (test) {
      if (!botToken || !chatId) {
        return NextResponse.json(
          { error: 'Test yuborish uchun Bot Token va Chat ID ni kiriting' },
          { status: 400 }
        );
      }
      const result = await sendTelegramTestMessage(botToken, chatId);
      if (!result.ok) {
        return NextResponse.json({ error: result.error }, { status: 400 });
      }
      return NextResponse.json({ success: true, message: 'Test xabar yuborildi!' });
    }

    await saveTelegramSettings({
      botToken: botToken || '',
      chatId: chatId || '',
      enabled: Boolean(enabled),
    });

    return NextResponse.json({ success: true, message: 'Sozlamalar saqlandi!' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
