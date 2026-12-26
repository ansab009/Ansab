import { useState } from 'react';
import { X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { HERO_IMAGE } from '../data/settings';
import { DishImage } from './DishImage';

const GALLERY_ITEMS = [
  {
    src: HERO_IMAGE,
    title: 'The Brick Oven',
    caption: 'Hand-stretched Neapolitan dough blistered beside glowing hardwood flames.',
  },
  {
    src: PRODUCTS[0].image,
    title: PRODUCTS[0].name,
    caption: 'Velvety Roman carbonara plated warm with aged pecorino and black pepper.',
  },
  {
    src: PRODUCTS[2].image,
    title: PRODUCTS[2].name,
    caption: 'Grilled tiger prawns, clams, and sweet cherry tomatoes tossed with linguine.',
  },
  {
    src: PRODUCTS[4].image,
    title: PRODUCTS[4].name,
    caption: 'Classic fior di latte mozzarella, crushed San Marzano tomatoes, and fresh basil.',
  },
  {
    src: PRODUCTS[1].image,
    title: PRODUCTS[1].name,
    caption: 'Coarse toasted black pepper folded into melted Pecorino Romano.',
  },
  {
    src: PRODUCTS[3].image,
    title: PRODUCTS[3].name,
    caption: 'San Marzano tomato, shaved garlic, and wild oregano on airy sourdough crust.',
  },
];

export function GallerySection() {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(
    null
  );

  return (
    <section
      id="gallery"
      className="border-t border-[#E3D2C3] bg-[#F4E5D9]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#657044] uppercase">
              From Our Table
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#321B18] sm:text-4xl">
              Gallery
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#6C524C]">
            A glimpse into our wood-fired kitchen, handmade pastas, and warm
            dining atmosphere.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative overflow-hidden rounded-xl bg-[#EBD8C8] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#651F1D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F0E8]"
            >
              <DishImage
                src={item.src}
                alt={item.title}
                label={item.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#321B18]/75 via-[#321B18]/10 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 text-[#F9F0E8]">
                <p className="font-serif text-lg font-medium">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Simple accessible lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#321B18]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#F9F0E8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F9F0E8]/90 text-[#321B18] transition-colors hover:bg-[#651F1D] hover:text-[#F9F0E8]"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <DishImage
              src={selected.src}
              alt={selected.title}
              label={selected.title}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="px-6 py-5">
              <h3 className="font-serif text-2xl font-semibold text-[#321B18]">
                {selected.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#6C524C]">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
