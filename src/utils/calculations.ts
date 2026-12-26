import { RESTAURANT_SETTINGS } from '../data/settings';
import type { CartItem, OrderTotals } from '../types';

export function calculateOrderTotals(
  items: CartItem[],
  taxRate: number = RESTAURANT_SETTINGS.taxRate,
  deliveryFee: number = RESTAURANT_SETTINGS.deliveryFee
): OrderTotals {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const tax = Math.round(subtotal * taxRate);
  const delivery = subtotal > 0 ? deliveryFee : 0;
  const grandTotal = subtotal + tax + delivery;

  return {
    subtotal,
    tax,
    delivery,
    grandTotal,
    itemCount,
  };
}

export function generateOrderReference(): string {
  const now = new Date();
  const datePart = `${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const randPart = String(Math.floor(1000 + Math.random() * 9000));
  return `IF-${datePart}-${randPart}`;
}
