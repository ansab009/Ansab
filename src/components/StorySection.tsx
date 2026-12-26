import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { HERO_IMAGE } from '../data/settings';
import { OliveBranchSVG } from './BotanicalAccent';
import { DishImage } from './DishImage';

interface StorySectionProps {
  onExploreMenu: () => void;
}

export function StorySection({ onExploreMenu }: StorySectionProps) {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#651F1D] text-[#F9F0E8]"
    >
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-12">
        {/* Left burgundy editorial story column */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:col-span-6 lg:px-16 lg:py-24">
          <p className="text-xs font-medium tracking-[0.22em] text-[#F4E5D9]/80 uppercase">
            A Taste of Italy
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#F9F0E8] sm:text-4xl lg:text-[44px]">
            Authentic Flavours,{' '}
            <span className="italic font-normal text-[#F4E5D9]">
              Warm Hospitality.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#F9F0E8]/85">
            Discover the passion of Italian cooking through handcrafted pasta,
            authentic Neapolitan pizza and carefully selected ingredients.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F9F0E8]/70">
            Every dough ball ferments slowly for forty-eight hours before
            meeting our wood-fired brick oven. Every pasta sauce is emulsified
            to order in the pan — never rushed, never compromised.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F9F0E8] px-7 py-3.5 text-sm font-medium text-[#651F1D] transition-colors duration-200 hover:bg-[#F4E5D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F0E8]"
            >
              <span>View Our Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <OliveBranchSVG className="h-14 w-24 text-[#F4E5D9]/40" />
          </div>
        </div>

        {/* Right atmospheric Italian photography collage */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#541B18] p-1.5 lg:col-span-6">
          <div className="col-span-2 overflow-hidden">
            <DishImage
              src={HERO_IMAGE}
              alt="Neapolitan wood-fired pizza and glowing hearth at Il Forno"
              label="Il Forno Hearth"
              className="h-64 w-full object-cover sm:h-72 lg:h-full lg:min-h-[260px]"
            />
          </div>
          <div className="overflow-hidden">
            <DishImage
              src={PRODUCTS[0].image}
              alt="Fresh handmade Spaghetti Carbonara"
              label="Handmade Pasta"
              className="h-44 w-full object-cover sm:h-52 lg:h-full"
            />
          </div>
          <div className="overflow-hidden">
            <DishImage
              src={PRODUCTS[4].image}
              alt="Wood-fired Pizza Napoletana Margherita"
              label="Classic Margherita"
              className="h-44 w-full object-cover sm:h-52 lg:h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
