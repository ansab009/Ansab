import { Checkout } from '../components/Checkout';
import type { OrderSnapshot } from '../types';

interface CheckoutPageProps {
  onBackToMenu: () => void;
  onOrderPrepared: (order: OrderSnapshot) => void;
}

export function CheckoutPage({
  onBackToMenu,
  onOrderPrepared,
}: CheckoutPageProps) {
  return (
    <div className="min-h-[70vh] bg-[#F9F0E8]">
      <Checkout
        onBackToMenu={onBackToMenu}
        onOrderPrepared={onOrderPrepared}
      />
    </div>
  );
}
