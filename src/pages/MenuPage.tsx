import { ArrowRight } from 'lucide-react';
import { MenuSection } from '../components/MenuSection';
import { useCart } from '../context/CartContext';
import { RESTAURANT_SETTINGS } from '../data/settings';
import { formatPKR } from '../utils/currency';

interface MenuPageProps {
  onGoToCheckout: () => void;
}

export function MenuPage({ onGoToCheckout }: MenuPageProps) {
  const { totals } = useCart();
  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);

  return (
    <div className="bg-[#F9F0E8]">
      {/* Page header banner */}
      <div className="border-b border-[#E3D2C3] bg-[#F4E5D9]/65">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8 sm:py-16">
          <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
            {RESTAURANT_SETTINGS.name} Menu
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#321B18] sm:text-5xl">
            Pasta & Wood-Fired Pizza
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6C524C] sm:text-base">
            Every dish is prepared fresh to order with authentic Italian
            techniques. All prices are in PKR ({taxPercent}% tax and{' '}
            {formatPKR(RESTAURANT_SETTINGS.deliveryFee)} delivery apply once per
            order).
          </p>
        </div>
      </div>

      <MenuSection showIntro={false} />

      {totals.itemCount > 0 && (
        <div className="border-t border-[#E3D2C3] bg-[#F4E5D9]/75">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
            <div className="text-center sm:text-left">
              <p className="font-serif text-lg font-medium text-[#321B18]">
                {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} in
                your order
              </p>
              <p className="text-sm text-[#6C524C] tabular-nums">
                Estimated total incl. tax & delivery:{' '}
                <span className="font-semibold text-[#321B18]">
                  {formatPKR(totals.grandTotal)}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToCheckout}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#651F1D] px-7 py-3 text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
