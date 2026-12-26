import { BookOpen, Flame, Leaf, UtensilsCrossed } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Wood-Fired Pizza',
    subtitle: '48-hour sourdough baked in brick',
    Icon: Flame,
  },
  {
    title: 'Handmade Pasta',
    subtitle: 'Rolled and cut fresh daily',
    Icon: UtensilsCrossed,
  },
  {
    title: 'Italian Ingredients',
    subtitle: 'San Marzano & aged cheeses',
    Icon: Leaf,
  },
  {
    title: 'Authentic Recipes',
    subtitle: 'True regional craft',
    Icon: BookOpen,
  },
];

export function FeatureStrip() {
  return (
    <section
      aria-label="Restaurant highlights"
      className="border-y border-[#E3D2C3] bg-[#F4E5D9]/65"
    >
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 lg:py-11">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {HIGHLIGHTS.map(({ title, subtitle, Icon }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#651F1D]/20 bg-[#F9F0E8] text-[#651F1D]">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="font-serif text-lg font-medium text-[#321B18]">
                  {title}
                </h2>
                <p className="mt-0.5 text-sm text-[#6C524C]">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
