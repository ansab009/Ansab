import { RESTAURANT_SETTINGS } from '../data/settings';
import type { CartItem, CustomerDetails, OrderTotals } from '../types';
import { formatPKR } from './currency';

export function buildWhatsAppOrderMessage(
  reference: string,
  customer: CustomerDetails,
  items: CartItem[],
  totals: OrderTotals
): string {
  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} × ${item.quantity} — ${formatPKR(
        item.product.price * item.quantity
      )} (${formatPKR(item.product.price)} each)`
  );

  const lines = [
    `*${RESTAURANT_SETTINGS.name} — New Order Request*`,
    `Reference: ${reference}`,
    '',
    '*Customer Details*',
    `Name: ${customer.name.trim()}`,
    `Mobile: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}`,
  ];

  if (customer.instructions.trim()) {
    lines.push(`Instructions: ${customer.instructions.trim()}`);
  }

  lines.push(
    '',
    '*Order Items*',
    ...itemLines,
    '',
    '*Bill Summary*',
    `Food Subtotal: ${formatPKR(totals.subtotal)}`,
    `Tax (${taxPercent}%): ${formatPKR(totals.tax)}`,
    `Delivery Fee: ${formatPKR(totals.delivery)}`,
    `*Grand Total: ${formatPKR(totals.grandTotal)}*`,
    '',
    'Please confirm availability and estimated delivery time. Thank you.'
  );

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const digits = RESTAURANT_SETTINGS.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isValidPakistaniMobile(value: string): boolean {
  const cleaned = value.replace(/[\s\-()]/g, '');
  return /^(?:\+92|92|0)3\d{9}$/.test(cleaned);
}
