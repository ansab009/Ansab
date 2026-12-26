import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { HERO_IMAGE } from '../data/settings';
import { OliveBranchSVG } from './BotanicalAccent';
import { DishImage } from './DishImage';
import { ProductCard } from './ProductCard';

interface SignatureDishesProps {
  onViewFullMenu: () => void;
}

export function SignatureDishes({ onViewFullMenu }: SignatureDishesProps) {
  return (
    <section
      id="specialties"
      className="bg-[#F9F0E8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E3D2C3] pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
              Our Specialties
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl lg:text-[42px]">
              Signature Dishes
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewFullMenu}
            className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium text-[#651F1D] transition-colors hover:text-[#541B18] sm:self-auto"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Editorial split layout: Ambience left, 5 product cards right */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left ambience frame */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-[#651F1D] text-[#F9F0E8] lg:col-span-4">
            <div className="relative overflow-hidden">
              <DishImage
                src={HERO_IMAGE}
                alt="Warm dining room atmosphere and brick pizza oven at Il Forno"
                label="Il Forno Kitchen"
                className="aspect-[4/3] w-full object-cover lg:aspect-[3/4]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#651F1D] via-[#651F1D]/20 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="relative flex flex-1 flex-col justify-end p-6 sm:p-8">
              <OliveBranchSVG className="mb-4 h-16 w-24 text-[#F9F0E8]/40" />
              <p className="font-serif text-2xl italic leading-snug">
                Five timeless recipes, made to order.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F9F0E8]/80">
                From silky Roman pastas to blistered Neapolitan pies, every dish
                leaves our kitchen hot and true to Italian tradition.
              </p>
            </div>
          </div>

          {/* Right cards grid — all 5 actual restaurant products + ordering note card */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
            <div className="flex flex-col justify-between rounded-xl border border-[#E3D2C3] bg-[#F4E5D9]/80 p-6 sm:p-7">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#657044] uppercase">
                  Direct Ordering
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#321B18]">
                  Fresh from our brick oven to your table.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6C524C]">
                  Browse our full menu by category, build your order with live
                  tax and delivery calculation, and send it straight to our
                  kitchen on WhatsApp.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E3D2C3] pt-4">
                <p className="text-xs text-[#6C524C] tabular-nums">
                  Flat Rs. 150 delivery · 17% tax · Cash on delivery
                </p>
                <button
                  type="button"
                  onClick={onViewFullMenu}
                  className="mt-3.5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#651F1D] bg-transparent text-sm font-medium text-[#651F1D] transition-colors duration-200 hover:bg-[#651F1D] hover:text-[#F9F0E8]"
                >
                  <span>Browse Full Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
