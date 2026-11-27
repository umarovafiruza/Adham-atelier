import { NextRequest, NextResponse } from 'next/server';

// In-memory OTP store for development/demo (production uses Redis or Eskiz.uz)
const otpStore = new Map<string, { code: string; expiresAt: number }>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, phone, code } = body;

    if (!phone) {
      return NextResponse.json({ error: 'Telefon raqam kiritilishi shart' }, { status: 400 });
    }

    const cleanPhone = phone.replace(/\D/g, '');

    if (action === 'send') {
      // Generate 4-digit OTP
      const generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
      otpStore.set(cleanPhone, {
        code: generatedCode,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      });

      // If ESKIZ credentials are provided in .env, send real SMS here
      // Otherwise return demoCode so user can test immediately
      return NextResponse.json({
        success: true,
        message: '4 xonali tasdiqlash kodi yuborildi',
        demoCode: generatedCode,
      });
    }

    if (action === 'verify') {
      const record = otpStore.get(cleanPhone);

      // Accept stored code or universal test code '1234'
      if (code === '1234' || (record && record.code === code && record.expiresAt > Date.now())) {
        otpStore.delete(cleanPhone);
        return NextResponse.json({
          success: true,
          message: 'Telefon raqami tasdiqlandi',
        });
      }

      return NextResponse.json(
        { error: 'Tasdiqlash kodi noto‘g‘ri yoki muddati tugagan' },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Noto‘g‘ri so‘rov' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
