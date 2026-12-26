import { Instagram, Facebook, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_SETTINGS } from '../data/settings';
import type { AppPage } from '../types';
import { BrandMark } from './BotanicalAccent';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const whatsappLink = `https://wa.me/${RESTAURANT_SETTINGS.whatsappNumber.replace(
    /[^\d]/g,
    ''
  )}`;

  return (
    <footer
      id="contact"
      className="border-t border-[#E3D2C3] bg-[#321B18] text-[#F9F0E8]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home', 'home')}
              className="flex items-center gap-2.5 text-left"
            >
              <BrandMark className="h-7 w-7 text-[#F4E5D9]" />
              <span className="font-serif text-2xl font-semibold text-[#F9F0E8]">
                {RESTAURANT_SETTINGS.name}
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F4E5D9]/75">
              {RESTAURANT_SETTINGS.description}
            </p>
            <p className="mt-4 text-xs tracking-wide text-[#F4E5D9]/60">
              {RESTAURANT_SETTINGS.hours}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base font-medium text-[#F9F0E8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F4E5D9]/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'home')}
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'about')}
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'gallery')}
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checkout')}
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  Checkout
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-medium text-[#F9F0E8]">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F4E5D9]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4E5D9]/60" />
                <span>{RESTAURANT_SETTINGS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F4E5D9]/60" />
                <a
                  href={`tel:${RESTAURANT_SETTINGS.phoneDisplay.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-[#F9F0E8] tabular-nums"
                >
                  {RESTAURANT_SETTINGS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F4E5D9]/60" />
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F9F0E8]"
                >
                  Order via WhatsApp
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={RESTAURANT_SETTINGS.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Il Forno on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4E5D9]/25 text-[#F4E5D9]/80 transition-colors hover:border-[#F9F0E8] hover:text-[#F9F0E8]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={RESTAURANT_SETTINGS.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Il Forno on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4E5D9]/25 text-[#F4E5D9]/80 transition-colors hover:border-[#F9F0E8] hover:text-[#F9F0E8]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F4E5D9]/15 pt-6 text-xs text-[#F4E5D9]/55 sm:flex-row sm:items-center">
          <p>
            © {year} {RESTAURANT_SETTINGS.name} Italian Restaurant. All rights
            reserved.
          </p>
          <p>Serving authentic Italian cuisine in Pakistan · Currency: PKR</p>
        </div>
      </div>
    </footer>
  );
}
