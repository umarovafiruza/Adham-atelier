'use client';

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Bot, Loader2 } from 'lucide-react';
import { PillButton } from '@/components/ui/PillButton';

export default function AdminSettingsPage() {
  const [botToken, setBotToken] = useState('');
  const [chatId, setChatId] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/settings/telegram')
      .then((res) => res.json())
      .then((data) => {
        if (data.botToken) setBotToken(data.botToken);
        if (data.chatId) setChatId(data.chatId);
        if (typeof data.enabled === 'boolean') setEnabled(data.enabled);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/settings/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botToken, chatId, enabled }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Saqlashda xatolik');

      setFeedback({ type: 'success', text: 'Telegram sozlamalari muvaffaqiyatli saqlandi!' });
    } catch (err: any) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestMessage = async () => {
    setIsTesting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/settings/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botToken, chatId, test: true }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Test xabar yuborilmadi');

      setFeedback({
        type: 'success',
        text: 'Test xabar Telegramga yuborildi! Telegramingizni tekshiring.',
      });
    } catch (err: any) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="pb-6 border-b border-[#E4E3E1]">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#6B6B66] font-semibold block mb-1">
          Integratsiyalar
        </span>
        <h1 className="text-2xl sm:text-3xl font-medium text-[#0D1216]">
          Telegram Bot & Xabarnomalar
        </h1>
      </div>

      {/* Main Form Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-[#FFFFFD] border border-[#E4E3E1] p-6 sm:p-8">
          <div className="flex items-center gap-3 pb-5 mb-6 border-b border-[#E4E3E1]">
            <div className="w-10 h-10 rounded-full bg-[#0D1216] text-white flex items-center justify-center">
              <Bot size={20} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#0D1216]">
                Buyurtmalarni Telegramga Yuborish
              </h2>
              <p className="text-[11px] text-[#6B6B66]">
                Xaridor buyurtma berishi bilan shu zahoti xabar keladi
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-xs text-[#6B6B66]">Yuklanmoqda...</div>
          ) : (
            <form onSubmit={handleSave} className="space-y-5">
              {/* Toggle switch */}
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#E4E3E1] bg-[#F9F8F6] cursor-pointer">
                <div>
                  <span className="text-xs font-semibold text-[#0D1216] block">
                    Telegram xabarnomani yoqish
                  </span>
                  <span className="text-[11px] text-[#6B6B66]">
                    Har bir yangi buyurtma haqida xabar berish
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="w-4 h-4 accent-[#0D1216] cursor-pointer"
                />
              </label>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Bot Token (@BotFather dan olinadi) *
                </label>
                <input
                  type="text"
                  placeholder="Masalan: 7123456789:AAH..."
                  value={botToken}
                  onChange={(e) => setBotToken(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs font-mono outline-none focus:border-[#0D1216]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#0D1216] mb-1.5">
                  Admin yoki Guruh Chat ID *
                </label>
                <input
                  type="text"
                  placeholder="Masalan: 123456789 yoki -1001234567890"
                  value={chatId}
                  onChange={(e) => setChatId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#CFCDC8] bg-white text-xs font-mono outline-none focus:border-[#0D1216]"
                />
              </div>

              {feedback && (
                <div
                  className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-[#B42318] border border-rose-200'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 size={16} className="shrink-0" />
                  ) : (
                    <AlertCircle size={16} className="shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="pt-3 flex flex-wrap gap-3">
                <PillButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" /> Saqlanmoqda...
                    </span>
                  ) : (
                    'Saqlash'
                  )}
                </PillButton>

                <PillButton
                  type="button"
                  variant="outline"
                  size="md"
                  disabled={isTesting}
                  onClick={handleTestMessage}
                >
                  <Send size={14} className="mr-1.5" />
                  <span>{isTesting ? 'Yuborilmoqda...' : 'Test Xabar Yuborish'}</span>
                </PillButton>
              </div>
            </form>
          )}
        </div>

        {/* Instructions Sidebar */}
        <div className="lg:col-span-5 bg-[#FFFFFD] border border-[#E4E3E1] p-6 space-y-4 h-fit text-xs text-[#6B6B66]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0D1216] pb-3 border-b border-[#E4E3E1]">
            Qanday qilib ulanadi? (3 qadam)
          </h3>

          <div className="space-y-3 leading-relaxed">
            <div>
              <strong className="text-[#0D1216] block mb-0.5">1-qadam: Bot yaratish</strong>
              Telegramda <code className="bg-[#EDEEE9] px-1 rounded text-[#0D1216]">@BotFather</code> ga kiring, <code className="bg-[#EDEEE9] px-1 rounded text-[#0D1216]">/newbot</code> yozing va berilgan uzun Tokenni yuqoriga joylashtiring.
            </div>

            <div>
              <strong className="text-[#0D1216] block mb-0.5">2-qadam: Botni ishga tushirish</strong>
              O‘zingiz yaratgan yangi botga kirib, albatta <strong>START</strong> tugmasini bosing (yoki uni menejerlar guruhiga qo‘shing).
            </div>

            <div>
              <strong className="text-[#0D1216] block mb-0.5">3-qadam: Chat ID olish</strong>
              Telegramda <code className="bg-[#EDEEE9] px-1 rounded text-[#0D1216]">@userinfobot</code> ga kirsangiz, u sizning ID raqamingizni beradi (masalan: <code className="bg-[#EDEEE9] px-1 rounded text-[#0D1216]">987654321</code>). Shu raqamni Chat ID ga yozing va "Test Xabar Yuborish" tugmasini bosing!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
