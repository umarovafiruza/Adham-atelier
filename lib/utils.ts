import { Currency } from '@/lib/i18n';

const RATES: Record<Currency, number> = {
  UZS: 1,
  USD: 12800,
  EUR: 13800,
};

export function formatPrice(amountUzs: number, currency: Currency = 'UZS'): string {
  if (currency === 'USD') {
    const usd = Math.round(amountUzs / RATES.USD);
    return `$${usd.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
  }
  if (currency === 'EUR') {
    const eur = Math.round(amountUzs / RATES.EUR);
    return `€${eur.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}`;
  }

  const formatted = Math.round(amountUzs)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} so'm`;
}
