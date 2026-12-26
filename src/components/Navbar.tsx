import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_SETTINGS } from '../data/settings';
import type { AppPage } from '../types';
import { BrandMark } from './BotanicalAccent';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

const NAV_LINKS: Array<{ label: string; page: AppPage; sectionId?: string }> = [
  { label: 'Home', page: 'home', sectionId: 'home' },
  { label: 'Menu', page: 'menu' },
  { label: 'About', page: 'home', sectionId: 'about' },
  { label: 'Gallery', page: 'home', sectionId: 'gallery' },
  { label: 'Contact', page: 'home', sectionId: 'contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { totals, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: AppPage, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  const handleOrderNow = () => {
    setMobileOpen(false);
    if (totals.itemCount > 0) {
      onNavigate('checkout');
    } else {
      onNavigate('menu');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3D2C3] bg-[#F9F0E8]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 lg:h-20">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="flex shrink-0 items-center gap-2.5 text-left whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8]"
          aria-label={`${RESTAURANT_SETTINGS.name} Home`}
        >
          <BrandMark className="h-7 w-7 shrink-0 text-[#651F1D]" />
          <span className="font-serif text-xl font-semibold tracking-tight text-[#321B18] sm:text-2xl">
            {RESTAURANT_SETTINGS.name}
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.page === 'menu' && currentPage === 'menu') ||
              (link.sectionId === 'home' && currentPage === 'home');
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.page, link.sectionId)}
                className={`shrink-0 whitespace-nowrap border-b pb-0.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8] ${
                  isActive
                    ? 'border-[#651F1D] text-[#651F1D]'
                    : 'border-transparent text-[#321B18]/85 hover:border-[#651F1D]/40 hover:text-[#651F1D]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Order CTA + Cart trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E3D2C3] bg-[#F4E5D9]/70 text-[#321B18] transition-colors duration-200 hover:border-[#651F1D] hover:text-[#651F1D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8]"
            aria-label={`Open shopping cart with ${totals.itemCount} items`}
          >
            <ShoppingBag className="h-4.5 w-4.5" strokeWidth={1.7} />
            {totals.itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#651F1D] px-1 text-[11px] font-semibold leading-none text-[#F9F0E8] tabular-nums">
                {totals.itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleOrderNow}
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-[#651F1D] px-5 py-2.5 text-sm font-medium text-[#F9F0E8] transition-colors duration-200 hover:bg-[#541B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8] sm:inline-flex"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#321B18] transition-colors hover:bg-[#F4E5D9] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="border-t border-[#E3D2C3] bg-[#F9F0E8] px-5 pb-6 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.page, link.sectionId)}
                className="flex h-11 items-center border-b border-[#E3D2C3]/60 text-left text-base font-medium text-[#321B18] transition-colors hover:text-[#651F1D]"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleOrderNow}
            className="mt-4 h-11 w-full rounded-md bg-[#651F1D] text-sm font-medium text-[#F9F0E8] transition-colors hover:bg-[#541B18]"
          >
            Order Now
          </button>
        </div>
      )}
    </header>
  );
}
