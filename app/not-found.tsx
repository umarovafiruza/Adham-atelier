import Link from 'next/link';
import { PillButton } from '@/components/ui/PillButton';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-[#6B6B66] mb-3">
        404 Xatolik
      </span>
      <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-[#0D1216] mb-4">
        Sahifa topilmadi
      </h1>
      <p className="text-xs sm:text-sm text-[#6B6B66] max-w-md mx-auto mb-8 leading-relaxed">
        Siz qidirayotgan sahifa o‘chirilgan, nomi o‘zgargan yoki vaqtincha mavjud bo‘lmasligi mumkin.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/">
          <PillButton variant="primary" size="md">
            Bosh sahifaga qaytish
          </PillButton>
        </Link>
        <Link href="/shop">
          <PillButton variant="outline" size="md">
            Katalogni ko‘rish
          </PillButton>
        </Link>
      </div>
    </div>
  );
}
