import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Info,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_SETTINGS } from '../data/settings';
import type { OrderSnapshot } from '../types';
import { formatPKR } from '../utils/currency';

interface ConfirmationProps {
  order: OrderSnapshot | null;
  onReturnHome: () => void;
  onBrowseMenu: () => void;
}

export function Confirmation({
  order,
  onReturnHome,
  onBrowseMenu,
}: ConfirmationProps) {
  const { clearCart } = useCart();
  const [copied, setCopied] = useState(false);
  const [cartCleared, setCartCleared] = useState(false);
  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-serif text-3xl font-semibold text-[#321B18]">
          No prepared order found
        </h1>
        <p className="mt-3 text-sm text-[#6C524C]">
          Start an order from our menu to generate a WhatsApp order summary.
        </p>
        <button
          type="button"
          onClick={onBrowseMenu}
          className="mt-7 rounded-md bg-[#651F1D] px-7 py-3 text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback textarea copy if clipboard API unavailable
      const el = document.createElement('textarea');
      el.value = order.messageText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleStartFresh = () => {
    clearCart();
    setCartCleared(true);
    onBrowseMenu();
  };

  return (
    <div className="min-h-[75vh] bg-[#F9F0E8] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-[#E3D2C3] bg-[#FFFBF6] p-6 sm:p-10">
          <div className="flex flex-col items-start gap-4 border-b border-[#E3D2C3] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
                Order Draft Ready
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl">
                Send Your Order on WhatsApp
              </h1>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-[#6C524C]">Reference</p>
              <p className="mt-0.5 font-sans text-sm font-semibold text-[#321B18] tabular-nums">
                {order.reference}
              </p>
              <p className="mt-0.5 text-xs text-[#6C524C]">{order.createdAt}</p>
            </div>
          </div>

          {/* Honest status notice — does not claim order is confirmed */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#651F1D]/20 bg-[#F4E5D9]/70 p-4 text-sm text-[#321B18]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#651F1D]" />
            <div>
              <p className="font-medium">
                Important: Your order is not confirmed yet.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#6C524C]">
                Opening WhatsApp prepares your message only. Please press send
                in WhatsApp and wait for {RESTAURANT_SETTINGS.name} to reply and
                confirm availability and delivery timing.
              </p>
            </div>
          </div>

          {/* Primary WhatsApp handoff actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#651F1D] px-6 text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>Open WhatsApp to Send Order</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="flex h-12 items-center justify-center gap-2 rounded-md border border-[#651F1D] bg-transparent px-6 text-sm font-medium text-[#651F1D] transition-colors hover:bg-[#F4E5D9]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#657044]" />
                  <span>Message Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Order Summary</span>
                </>
              )}
            </button>
          </div>

          {/* Customer details summary */}
          <div className="mt-8 grid gap-6 border-t border-[#E3D2C3] pt-7 sm:grid-cols-2">
            <div>
              <h2 className="font-serif text-lg font-medium text-[#321B18]">
                Delivery Information
              </h2>
              <dl className="mt-3 space-y-1.5 text-sm text-[#6C524C]">
                <div>
                  <dt className="sr-only">Name</dt>
                  <dd className="font-medium text-[#321B18]">
                    {order.customer.name}
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Mobile</dt>
                  <dd className="tabular-nums">{order.customer.phone}</dd>
                </div>
                <div>
                  <dt className="sr-only">Address</dt>
                  <dd className="leading-relaxed">{order.customer.address}</dd>
                </div>
                {order.customer.instructions && (
                  <div className="pt-1">
                    <dt className="text-xs font-medium text-[#321B18]">
                      Instructions
                    </dt>
                    <dd className="mt-0.5 text-xs">
                      {order.customer.instructions}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div>
              <h2 className="font-serif text-lg font-medium text-[#321B18]">
                Bill Summary
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between text-[#6C524C]">
                  <dt>Food Subtotal</dt>
                  <dd className="text-[#321B18] tabular-nums">
                    {formatPKR(order.totals.subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#6C524C]">
                  <dt>Tax ({taxPercent}%)</dt>
                  <dd className="text-[#321B18] tabular-nums">
                    {formatPKR(order.totals.tax)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#6C524C]">
                  <dt>Delivery Fee</dt>
                  <dd className="text-[#321B18] tabular-nums">
                    {formatPKR(order.totals.delivery)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E3D2C3] pt-2.5 font-semibold text-[#321B18]">
                  <dt className="font-serif text-base">Grand Total</dt>
                  <dd className="tabular-nums">
                    {formatPKR(order.totals.grandTotal)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Itemized list */}
          <div className="mt-7 border-t border-[#E3D2C3] pt-6">
            <h2 className="font-serif text-lg font-medium text-[#321B18]">
              Ordered Items
            </h2>
            <ul className="mt-3 divide-y divide-[#E3D2C3]/70 text-sm">
              {order.items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-4 py-2.5"
                >
                  <div>
                    <span className="font-medium text-[#321B18]">
                      {product.name}
                    </span>{' '}
                    <span className="text-[#6C524C] tabular-nums">
                      × {quantity}
                    </span>
                  </div>
                  <span className="font-medium text-[#321B18] tabular-nums">
                    {formatPKR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Preview of prepared message */}
          <details className="mt-6 rounded-lg border border-[#E3D2C3] bg-[#F9F0E8] p-4">
            <summary className="cursor-pointer text-xs font-medium text-[#321B18]">
              Preview prepared WhatsApp message
            </summary>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#6C524C]">
              {order.messageText}
            </pre>
          </details>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3D2C3] pt-6">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#651F1D] transition-colors hover:text-[#541B18]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </button>

            <button
              type="button"
              onClick={handleStartFresh}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#321B18] transition-colors hover:text-[#651F1D]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{cartCleared ? 'Order More Dishes' : 'Clear Cart & Order Again'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
