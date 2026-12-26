import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_SETTINGS } from '../data/settings';
import { formatPKR } from '../utils/currency';
import { DishImage } from './DishImage';

interface ShoppingCartProps {
  onCheckout: () => void;
  onBrowseMenu: () => void;
}

export function ShoppingCart({ onCheckout, onBrowseMenu }: ShoppingCartProps) {
  const {
    items,
    totals,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeCart}
        aria-label="Close cart backdrop"
        className="fixed inset-0 bg-[#321B18]/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-over drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F9F0E8] text-[#321B18] shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-[#E3D2C3] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#651F1D]" strokeWidth={1.6} />
            <h2 className="font-serif text-xl font-semibold text-[#321B18]">
              Your Order
            </h2>
            {totals.itemCount > 0 && (
              <span className="text-sm text-[#6C524C] tabular-nums">
                ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#321B18] transition-colors hover:bg-[#F4E5D9] hover:text-[#651F1D]"
            aria-label="Close shopping cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E5D9] text-[#651F1D]/70">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.4} />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-medium text-[#321B18]">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#6C524C]">
                Add our wood-fired pizzas or handmade pastas to begin your order.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  onBrowseMenu();
                }}
                className="mt-6 rounded-md bg-[#651F1D] px-6 py-3 text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E3D2C3]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                  <DishImage
                    src={product.image}
                    alt={product.name}
                    label={product.shortName}
                    className="h-20 w-24 shrink-0 rounded-lg object-cover bg-[#F4E5D9]"
                  />

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-base font-medium leading-snug text-[#321B18]">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="shrink-0 p-1 text-[#6C524C] transition-colors hover:text-[#651F1D]"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-0.5 text-xs text-[#6C524C] tabular-nums">
                      {formatPKR(product.price)} each
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-md border border-[#E3D2C3] bg-[#FFFBF6]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center text-[#321B18] transition-colors hover:text-[#651F1D]"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center text-[#321B18] transition-colors hover:text-[#651F1D]"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#321B18] tabular-nums">
                        {formatPKR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Summary footer */}
        {items.length > 0 && (
          <div className="border-t border-[#E3D2C3] bg-[#F4E5D9]/75 px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#6C524C]">
                <dt>Food Subtotal</dt>
                <dd className="font-medium text-[#321B18] tabular-nums">
                  {formatPKR(totals.subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-[#6C524C]">
                <dt>Tax ({taxPercent}%)</dt>
                <dd className="font-medium text-[#321B18] tabular-nums">
                  {formatPKR(totals.tax)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-[#6C524C]">
                <dt>Delivery Charges</dt>
                <dd className="font-medium text-[#321B18] tabular-nums">
                  {formatPKR(totals.delivery)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#E3D2C3] pt-3 text-base font-semibold text-[#321B18]">
                <dt className="font-serif text-lg">Grand Total</dt>
                <dd className="tabular-nums">{formatPKR(totals.grandTotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                closeCart();
                onCheckout();
              }}
              className="mt-5 flex h-12 w-full items-center justify-center rounded-md bg-[#651F1D] text-sm font-medium tracking-wide text-[#F9F0E8] transition-colors duration-200 hover:bg-[#541B18]"
            >
              Proceed to Checkout
            </button>

            <button
              type="button"
              onClick={clearCart}
              className="mt-2.5 w-full py-1.5 text-center text-xs text-[#6C524C] underline-offset-2 transition-colors hover:text-[#651F1D] hover:underline"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
