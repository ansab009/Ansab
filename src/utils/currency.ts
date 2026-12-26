import { RESTAURANT_SETTINGS } from '../data/settings';

export function formatPKR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${RESTAURANT_SETTINGS.currencySymbol} ${safeAmount.toLocaleString('en-PK')}`;
}
