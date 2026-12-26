import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, PRODUCTS, type MenuFilter } from '../data/products';
import { RESTAURANT_SETTINGS } from '../data/settings';
import { formatPKR } from '../utils/currency';
import { ProductCard } from './ProductCard';

interface MenuSectionProps {
  title?: string;
  showIntro?: boolean;
}

export function MenuSection({
  title = 'Our Menu',
  showIntro = true,
}: MenuSectionProps) {
  const [activeFilter, setActiveFilter] = useState<MenuFilter>('All Items');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Items') return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const taxPercent = Math.round(RESTAURANT_SETTINGS.taxRate * 100);

  return (
    <section id="menu" className="bg-[#F9F0E8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {showIntro && (
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
              Freshly Prepared
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl lg:text-[42px]">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6C524C] sm:text-base">
              Prices are in Pakistani Rupees (PKR). Standard {taxPercent}% tax
              and flat {formatPKR(RESTAURANT_SETTINGS.deliveryFee)} delivery fee
              apply once per order at checkout.
            </p>
          </div>
        )}

        {/* Interactive category filter control */}
        <div
          className={`${showIntro ? 'mt-10' : 'mt-2'} flex flex-wrap items-center justify-center gap-2`}
          role="tablist"
          aria-label="Filter menu by category"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            const count =
              category === 'All Items'
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`shrink-0 whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] ${
                  isActive
                    ? 'bg-[#651F1D] text-[#F9F0E8]'
                    : 'border border-[#E3D2C3] bg-[#FFFBF6] text-[#321B18] hover:border-[#651F1D]/50 hover:text-[#651F1D]'
                }`}
              >
                {category}{' '}
                <span
                  className={`ml-1 tabular-nums ${
                    isActive ? 'text-[#F9F0E8]/75' : 'text-[#6C524C]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Product grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
