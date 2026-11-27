'use client';

import { useEffect } from 'react';
import { PillButton } from '@/components/ui/PillButton';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#B42318] mb-3">
        Kutilmagan xatolik
      </span>
      <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#0D1216] mb-4">
        Nimadir noto‘g‘ri ketdi
      </h1>
      <p className="text-xs sm:text-sm text-[#6B6B66] max-w-md mx-auto mb-8 leading-relaxed">
        Sahifani qayta yuklashga urinib ko‘ring yoki bosh sahifaga qayting.
      </p>
      <div className="flex gap-3">
        <PillButton variant="primary" size="md" onClick={() => reset()}>
          Qayta urinish
        </PillButton>
        <PillButton variant="outline" size="md" onClick={() => window.location.href = '/'}>
          Bosh sahifaga o‘tish
        </PillButton>
      </div>
    </div>
  );
}
