import { HERO_IMAGE, RESTAURANT_SETTINGS } from '../data/settings';
import { OliveBranchSVG } from './BotanicalAccent';
import { DishImage } from './DishImage';

interface HeroProps {
  onViewMenu: () => void;
  onOrderNow: () => void;
}

export function Hero({ onViewMenu, onOrderNow }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F9F0E8] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy column */}
          <div className="relative flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
              {RESTAURANT_SETTINGS.categoryLabel}
            </p>

            <h1
              className="mt-4 font-serif font-semibold leading-[1.06] tracking-[-0.02em] text-[#321B18]"
              style={{ fontSize: 'clamp(3rem, 5.4vw, 4.75rem)' }}
            >
              {RESTAURANT_SETTINGS.name}
            </h1>

            <p className="mt-2 font-serif text-xl italic text-[#651F1D] sm:text-2xl">
              Tradizione Napoletana
            </p>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#6C524C] sm:text-[17px]">
              {RESTAURANT_SETTINGS.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onViewMenu}
                className="shrink-0 whitespace-nowrap rounded-md bg-[#651F1D] px-7 py-3.5 text-sm font-medium tracking-wide text-[#F9F0E8] transition-colors duration-200 hover:bg-[#541B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8]"
              >
                View Menu
              </button>

              <button
                type="button"
                onClick={onOrderNow}
                className="shrink-0 whitespace-nowrap rounded-md border border-[#651F1D] bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-[#651F1D] transition-colors duration-200 hover:bg-[#651F1D] hover:text-[#F9F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8]"
              >
                Order Now
              </button>
            </div>

            <div className="mt-10 flex items-center gap-3 text-xs text-[#6C524C]">
              <span>{RESTAURANT_SETTINGS.locationShort}</span>
              <span aria-hidden="true">·</span>
              <span>{RESTAURANT_SETTINGS.hours}</span>
            </div>

            <OliveBranchSVG className="pointer-events-none mt-6 hidden h-20 w-28 text-[#657044]/65 lg:block" />
          </div>

          {/* Right photography column */}
          <div className="relative lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-2xl bg-[#F4E5D9] shadow-[0_24px_60px_-24px_rgba(50,27,24,0.28)]">
              <DishImage
                src={HERO_IMAGE}
                alt="Authentic blistered Neapolitan Margherita pizza beside a glowing brick wood-fired oven with fresh olive branches at Il Forno"
                label="Wood-Fired Neapolitan Pizza"
                priority
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[460px]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#321B18]/70 via-[#321B18]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#F9F0E8]">
                <p className="font-serif text-base italic tracking-wide sm:text-lg">
                  Baked fresh at 450°C in our brick oven
                </p>
                <span className="hidden text-xs tracking-wider text-[#F9F0E8]/85 sm:inline">
                  48-Hour Dough
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
