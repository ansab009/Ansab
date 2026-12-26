import { useState, type FormEvent } from 'react';
import { ArrowLeft, MessageCircle, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_SETTINGS } from '../data/settings';
import type { CustomerDetails, OrderSnapshot } from '../types';
import { generateOrderReference } from '../utils/calculations';
import { formatPKR } from '../utils/currency';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  isValidPakistaniMobile,
} from '../utils/whatsapp';
import { DishImage } from './DishImage';

interface CheckoutProps {
  onBackToMenu: () => void;
  onOrderPrepared: (order: OrderSnapshot) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export function Checkout({ onBackToMenu, onOrderPrepared }: CheckoutProps) {
  const { items, totals, updateQuantity, removeFromCart, saveLastOrder } =
    useCart();
  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    instructions: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (customer.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!isValidPakistaniMobile(customer.phone.trim())) {
      next.phone =
        'Enter a valid Pakistani mobile number (e.g., 0300-1234567 or +923001234567).';
    }
    if (customer.address.trim().length < 10) {
      next.address =
        'Please provide a complete delivery address including street, sector, and city.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const reference = generateOrderReference();
    const messageText = buildWhatsAppOrderMessage(
      reference,
      customer,
      items,
      totals
    );
    const whatsappUrl = buildWhatsAppUrl(messageText);

    const snapshot: OrderSnapshot = {
      reference,
      createdAt: new Date().toLocaleString('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        instructions: customer.instructions.trim(),
      },
      items: items.map((entry) => ({ ...entry })),
      totals: { ...totals },
      whatsappUrl,
      messageText,
    };

    saveLastOrder(snapshot);
    onOrderPrepared(snapshot);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl">
          Your cart is empty
        </h1>
        <p className="mt-3 text-[#6C524C]">
          Please select dishes from our menu before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={onBackToMenu}
          className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#651F1D] px-7 py-3.5 text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Menu</span>
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <button
        type="button"
        onClick={onBackToMenu}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#651F1D] transition-colors hover:text-[#541B18]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Menu</span>
      </button>

      <div className="mt-5 border-b border-[#E3D2C3] pb-6">
        <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
          Order Checkout
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl">
          Complete Your Order
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6C524C]">
          Fill in your delivery details below to prepare your itemized order for
          WhatsApp. Your order is only confirmed once {RESTAURANT_SETTINGS.name}{' '}
          responds on WhatsApp.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid items-start gap-10 lg:grid-cols-12"
      >
        {/* Left customer form */}
        <div className="space-y-6 rounded-2xl border border-[#E3D2C3] bg-[#FFFBF6] p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-medium text-[#321B18]">
            Delivery Details
          </h2>

          <div>
            <label
              htmlFor="customer-name"
              className="block text-sm font-medium text-[#321B18]"
            >
              Customer Name <span className="text-[#651F1D]">*</span>
            </label>
            <input
              id="customer-name"
              type="text"
              autoComplete="name"
              required
              value={customer.name}
              onChange={(e) => {
                setCustomer((prev) => ({ ...prev, name: e.target.value }));
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g., Ayesha Khan"
              className={`mt-2 h-12 w-full rounded-md border bg-[#F9F0E8] px-4 text-sm text-[#321B18] placeholder:text-[#6C524C]/60 focus:border-[#651F1D] focus:outline-none focus:ring-2 focus:ring-[#651F1D]/20 ${
                errors.name ? 'border-[#651F1D]' : 'border-[#E3D2C3]'
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-[#651F1D]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer-phone"
              className="block text-sm font-medium text-[#321B18]"
            >
              Pakistani Mobile Number <span className="text-[#651F1D]">*</span>
            </label>
            <input
              id="customer-phone"
              type="tel"
              autoComplete="tel"
              required
              value={customer.phone}
              onChange={(e) => {
                setCustomer((prev) => ({ ...prev, phone: e.target.value }));
                if (errors.phone)
                  setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="0300-1234567"
              className={`mt-2 h-12 w-full rounded-md border bg-[#F9F0E8] px-4 text-sm text-[#321B18] placeholder:text-[#6C524C]/60 focus:border-[#651F1D] focus:outline-none focus:ring-2 focus:ring-[#651F1D]/20 ${
                errors.phone ? 'border-[#651F1D]' : 'border-[#E3D2C3]'
              }`}
            />
            <p className="mt-1.5 text-xs text-[#6C524C]">
              Accepted formats: 03XX-XXXXXXX or +923XXXXXXXXX
            </p>
            {errors.phone && (
              <p className="mt-1 text-xs font-medium text-[#651F1D]">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer-address"
              className="block text-sm font-medium text-[#321B18]"
            >
              Complete Delivery Address <span className="text-[#651F1D]">*</span>
            </label>
            <textarea
              id="customer-address"
              rows={3}
              required
              value={customer.address}
              onChange={(e) => {
                setCustomer((prev) => ({ ...prev, address: e.target.value }));
                if (errors.address)
                  setErrors((prev) => ({ ...prev, address: undefined }));
              }}
              placeholder="House/Apartment number, street, block/sector, landmark, and city"
              className={`mt-2 w-full rounded-md border bg-[#F9F0E8] px-4 py-3 text-sm text-[#321B18] placeholder:text-[#6C524C]/60 focus:border-[#651F1D] focus:outline-none focus:ring-2 focus:ring-[#651F1D]/20 ${
                errors.address ? 'border-[#651F1D]' : 'border-[#E3D2C3]'
              }`}
            />
            {errors.address && (
              <p className="mt-1.5 text-xs font-medium text-[#651F1D]">
                {errors.address}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customer-instructions"
              className="block text-sm font-medium text-[#321B18]"
            >
              Additional Instructions{' '}
              <span className="font-normal text-[#6C524C]">(Optional)</span>
            </label>
            <textarea
              id="customer-instructions"
              rows={2}
              value={customer.instructions}
              onChange={(e) =>
                setCustomer((prev) => ({ ...prev, instructions: e.target.value }))
              }
              placeholder="Extra chili flakes, gate code, cutlery preference, or allergy notes"
              className="mt-2 w-full rounded-md border border-[#E3D2C3] bg-[#F9F0E8] px-4 py-3 text-sm text-[#321B18] placeholder:text-[#6C524C]/60 focus:border-[#651F1D] focus:outline-none focus:ring-2 focus:ring-[#651F1D]/20"
            />
          </div>

          <div className="rounded-lg border border-[#E3D2C3] bg-[#F4E5D9]/60 p-4 text-xs leading-relaxed text-[#6C524C]">
            <p className="font-medium text-[#321B18]">How WhatsApp Ordering Works</p>
            <p className="mt-1">
              Clicking Place Order generates a complete itemized summary ready
              to send to {RESTAURANT_SETTINGS.name} on WhatsApp. Please note
              that your order is not confirmed until our kitchen accepts your
              message and confirms delivery time.
            </p>
          </div>
        </div>

        {/* Right itemized order summary */}
        <div className="rounded-2xl border border-[#E3D2C3] bg-[#F4E5D9]/70 p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-serif text-2xl font-medium text-[#321B18]">
            Order Summary
          </h2>

          <ul className="mt-5 divide-y divide-[#E3D2C3]">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-3 py-4 first:pt-0">
                <DishImage
                  src={product.image}
                  alt={product.name}
                  label={product.shortName}
                  className="h-16 w-20 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-sm font-medium leading-snug text-[#321B18]">
                      {product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="text-[#6C524C] hover:text-[#651F1D]"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center rounded border border-[#E3D2C3] bg-[#FFFBF6]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="flex h-7 w-7 items-center justify-center text-[#321B18] hover:text-[#651F1D]"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center text-[#321B18] hover:text-[#651F1D]"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="h-3 w-3" />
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

          <dl className="mt-5 space-y-2.5 border-t border-[#E3D2C3] pt-5 text-sm">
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
            <div className="flex items-center justify-between border-t border-[#E3D2C3] pt-3.5 text-[#321B18]">
              <dt className="font-serif text-lg font-semibold">Grand Total</dt>
              <dd className="text-xl font-semibold tabular-nums">
                {formatPKR(totals.grandTotal)}
              </dd>
            </div>
          </dl>

          <button
            type="submit"
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#651F1D] text-sm font-medium tracking-wide text-[#F9F0E8] transition-colors duration-200 hover:bg-[#541B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4E5D9]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Place Order</span>
          </button>

          <p className="mt-3 text-center text-xs text-[#6C524C]">
            Cash on Delivery · Itemized bill sent via WhatsApp
          </p>
        </div>
      </form>
    </div>
  );
}
