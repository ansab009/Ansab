import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatPKR } from '../utils/currency';
import { DishImage } from './DishImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => Math.min(20, prev + 1));

  const handleAdd = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setQuantity(1);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E3D2C3]/85 bg-[#FFFBF6] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-20px_rgba(50,27,24,0.22)]">
      <div className="relative overflow-hidden bg-[#F4E5D9]">
        <DishImage
          src={product.image}
          alt={product.name}
          label={product.shortName}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className={`flex flex-1 flex-col ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}>
        <div className="flex items-center justify-between gap-2 text-xs text-[#657044]">
          <span className="font-medium tracking-[0.14em] uppercase">
            {product.category}
          </span>
          {product.featuredNote && (
            <span className="text-[#6C524C]">{product.featuredNote}</span>
          )}
        </div>

        <h3
          className={`mt-2 font-serif font-semibold leading-snug text-[#321B18] ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          {product.name}
        </h3>

        <p
          className={`mt-2 flex-1 leading-relaxed text-[#6C524C] ${
            compact ? 'text-sm line-clamp-2' : 'text-sm'
          }`}
        >
          {product.description}
        </p>

        {!compact && (
          <p className="mt-3 text-xs text-[#6C524C]/85">{product.details}</p>
        )}

        <div className="mt-5 border-t border-[#E3D2C3]/75 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-sans text-lg font-semibold text-[#321B18] tabular-nums">
              {formatPKR(product.price)}
            </span>

            <div
              className="flex items-center rounded-md border border-[#E3D2C3] bg-[#F9F0E8]"
              aria-label={`Quantity for ${product.name}`}
            >
              <button
                type="button"
                onClick={handleDecrease}
                className="flex h-9 w-9 items-center justify-center text-[#321B18] transition-colors hover:text-[#651F1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D]"
                aria-label={`Decrease quantity of ${product.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-medium text-[#321B18] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                className="flex h-9 w-9 items-center justify-center text-[#321B18] transition-colors hover:text-[#651F1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D]"
                aria-label={`Increase quantity of ${product.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3.5 flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF6] ${
              justAdded
                ? 'bg-[#657044] text-[#F9F0E8]'
                : 'bg-[#651F1D] text-[#F9F0E8] hover:bg-[#541B18]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" strokeWidth={2} />
                <span>Added to Cart</span>
              </>
            ) : (
              <span>Add to Cart</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
